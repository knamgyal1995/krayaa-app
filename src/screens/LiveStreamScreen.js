import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Animated,
  Modal,
} from 'react-native';
import {colors} from '../theme/colors';

const MOCK_CHAT = [
  {id: '1', user: 'sneha_r', msg: 'omg this kurta is stunning 😍', time: '3:01'},
  {id: '2', user: 'pooja.k', msg: 'what is the price?', time: '3:01'},
  {id: '3', user: 'rahul_buy', msg: 'adding to cart!', time: '3:02'},
  {id: '4', user: 'ritika_m', msg: 'does it come in blue?', time: '3:02'},
  {id: '5', user: 'anika.s', msg: 'BUY NOW!! 🛒', time: '3:02'},
];

const PINNED_PRODUCT = {
  name: 'Boho Floral Kurta Set',
  originalPrice: '₹2,499',
  livePrice: '₹1,299',
  discount: '48% OFF',
  stock: 12,
};

export default function LiveStreamScreen({navigation, route}) {
  const stream = route?.params?.stream ?? {
    title: 'Summer Collection Drop',
    host: '@priya_style',
    viewers: '2.4K',
  };

  const [chat, setChat] = useState(MOCK_CHAT);
  const [message, setMessage] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(847);
  const flatListRef = useRef(null);

  // Flash Sale
  const [flashActive, setFlashActive] = useState(false);
  const [flashSecondsLeft, setFlashSecondsLeft] = useState(0);
  const [flashPrice] = useState('₹999');

  // Cart
  const [cartCount, setCartCount] = useState(0);
  const [cartVisible, setCartVisible] = useState(false);

  // Follow
  const [following, setFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(12400);

  useEffect(() => {
    if (!flashActive) return;
    const interval = setInterval(() => {
      setFlashSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setFlashActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [flashActive]);

  const sendMessage = () => {
    if (!message.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      user: 'you',
      msg: message.trim(),
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    };
    setChat(prev => [...prev, newMsg]);
    setMessage('');
    setTimeout(() => flatListRef.current?.scrollToEnd({animated: true}), 100);
  };

  const handleLike = () => {
    setLiked(prev => !prev);
    setLikeCount(prev => (liked ? prev - 1 : prev + 1));
  };

  const handleFollow = () => {
    setFollowing(prev => !prev);
    setFollowerCount(prev => (following ? prev - 1 : prev + 1));
  };

  const handleFlash = () => {
    if (!flashActive) {
      setFlashActive(true);
      setFlashSecondsLeft(30);
    }
  };

  const displayPrice = flashActive ? flashPrice : PINNED_PRODUCT.livePrice;

  const renderChatMessage = ({item}) => (
    <View style={styles.chatRow}>
      <Text style={styles.chatUser}>{item.user} </Text>
      <Text style={styles.chatMsg}>{item.msg}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Video area */}
      <View style={styles.videoArea}>
        <View style={styles.videoPlaceholder}>
          <Text style={styles.videoIcon}>▶</Text>
        </View>

        {/* Top overlay */}
        <View style={styles.topOverlay}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>✕</Text>
          </TouchableOpacity>

          <View style={styles.streamMeta}>
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>
            <View style={styles.viewerBadge}>
              <Text style={styles.viewerText}>👁 {stream.viewers}</Text>
            </View>
            {/* Cart Button */}
            <TouchableOpacity
              style={styles.cartBtn}
              onPress={() => setCartVisible(true)}>
              <Text style={styles.cartIcon}>🛒</Text>
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Host info */}
        <View style={styles.hostOverlay}>
          <View style={styles.hostAvatar}>
            <Text style={styles.hostAvatarText}>
              {stream.host?.[1]?.toUpperCase() ?? 'P'}
            </Text>
          </View>
          <View style={styles.hostInfo}>
            <Text style={styles.hostName}>{stream.host}</Text>
            <Text style={styles.followerCount}>
              {(followerCount / 1000).toFixed(1)}K followers
            </Text>
            <Text style={styles.streamTitle} numberOfLines={1}>
              {stream.title}
            </Text>
          </View>
          {/* Follow Button */}
          <TouchableOpacity
            style={following ? styles.followingBtn : styles.followBtn}
            onPress={handleFollow}>
            <Text style={following ? styles.followingBtnText : styles.followBtnText}>
              {following ? 'Following ✓' : 'Follow'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
            <Text style={styles.actionIcon}>{liked ? '❤️' : '🤍'}</Text>
            <Text style={styles.actionLabel}>{likeCount}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>🔗</Text>
            <Text style={styles.actionLabel}>Share</Text>
          </TouchableOpacity>
          {/* Flash Deal Button */}
          <TouchableOpacity style={styles.flashActionBtn} onPress={handleFlash}>
            <Text style={styles.flashActionIcon}>⚡</Text>
            <Text style={styles.flashActionLabel}>Flash</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Flash Sale Banner */}
      {flashActive && (
        <View style={styles.flashBanner}>
          <View style={styles.flashBannerLeft}>
            <Text style={styles.flashBannerIcon}>⚡</Text>
            <Text style={styles.flashBannerLabel}>FLASH DEAL</Text>
          </View>
          <Text style={styles.flashCountdown}>
            0:{flashSecondsLeft < 10 ? '0' + flashSecondsLeft : flashSecondsLeft}
          </Text>
        </View>
      )}

      {/* Pinned Product Card */}
      <View style={styles.pinnedCard}>
        <View style={styles.pinnedThumb}>
          <Text style={styles.pinnedThumbIcon}>👗</Text>
        </View>
        <View style={styles.pinnedInfo}>
          <Text style={styles.pinnedName} numberOfLines={1}>
            {PINNED_PRODUCT.name}
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.livePrice}>{displayPrice}</Text>
            {flashActive && (
              <View style={styles.flashBadge}>
                <Text style={styles.flashBadgeText}>⚡ FLASH</Text>
              </View>
            )}
            {!flashActive && (
              <>
                <Text style={styles.originalPrice}>{PINNED_PRODUCT.originalPrice}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{PINNED_PRODUCT.discount}</Text>
                </View>
              </>
            )}
          </View>
          <Text style={styles.stockText}>Only {PINNED_PRODUCT.stock} left!</Text>
        </View>
        <View style={styles.buyBtnGroup}>
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() => navigation.navigate('Checkout', {product: PINNED_PRODUCT})}>
            <Text style={styles.buyBtnText}>BUY NOW</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addToCartBtn}
            onPress={() => setCartCount(prev => prev + 1)}>
            <Text style={styles.addToCartText}>ADD TO CART</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat + Input */}
      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}>
        <FlatList
          ref={flatListRef}
          data={chat}
          renderItem={renderChatMessage}
          keyExtractor={item => item.id}
          style={styles.chatList}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.chatInput}
            value={message}
            onChangeText={setMessage}
            placeholder="Say something..."
            placeholderTextColor={colors.textSecondary}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Cart Modal */}
      <Modal
        visible={cartVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setCartVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.cartSheet}>
            <View style={styles.cartHeader}>
              <Text style={styles.cartTitle}>Your Cart 🛒</Text>
              <TouchableOpacity onPress={() => setCartVisible(false)}>
                <Text style={styles.cartClose}>✕</Text>
              </TouchableOpacity>
            </View>
            {cartCount === 0 ? (
              <View style={styles.emptyCart}>
                <Text style={styles.emptyCartText}>Cart is empty</Text>
              </View>
            ) : (
              <View>
                <View style={styles.cartItem}>
                  <Text style={styles.cartItemName}>
                    {cartCount} × {PINNED_PRODUCT.name}
                  </Text>
                  <Text style={styles.cartItemPrice}>
                    {flashActive ? flashPrice : PINNED_PRODUCT.livePrice}
                  </Text>
                </View>
                <View style={styles.cartDivider} />
                <View style={styles.cartTotalRow}>
                  <Text style={styles.cartTotalLabel}>Total</Text>
                  <Text style={styles.cartTotalValue}>
                    ₹{(parseInt((flashActive ? flashPrice : PINNED_PRODUCT.livePrice).replace(/[₹,]/g, '')) * cartCount).toLocaleString('en-IN')}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.checkoutBtn}
                  onPress={() => {
                    setCartVisible(false);
                    navigation.navigate('Checkout', {product: PINNED_PRODUCT});
                  }}>
                  <Text style={styles.checkoutBtnText}>CHECKOUT</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoArea: {
    height: 280,
    position: 'relative',
    backgroundColor: '#0A0A1A',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoIcon: {
    fontSize: 48,
    color: colors.textSecondary,
  },
  topOverlay: {
    position: 'absolute',
    top: 48,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  streamMeta: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: colors.accentCoral,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  liveBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  viewerBadge: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  viewerText: {
    color: '#fff',
    fontSize: 12,
  },
  cartBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartIcon: {
    fontSize: 18,
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.accentCoral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
  hostOverlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  hostAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.brandPurple,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  hostAvatarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  hostInfo: {
    flex: 1,
  },
  hostName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  followerCount: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
  },
  streamTitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
  },
  followBtn: {
    backgroundColor: colors.brandPurple,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  followBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  followingBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.brandPurple,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  followingBtnText: {
    color: colors.brandPurple,
    fontSize: 12,
    fontWeight: '700',
  },
  actions: {
    position: 'absolute',
    right: 12,
    bottom: 16,
    gap: 16,
  },
  actionBtn: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 11,
    marginTop: 2,
  },
  flashActionBtn: {
    backgroundColor: '#2A1F00',
    borderWidth: 1,
    borderColor: '#F5A623',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
  },
  flashActionIcon: {
    fontSize: 20,
  },
  flashActionLabel: {
    fontSize: 10,
    color: '#F5A623',
    marginTop: 2,
  },
  flashBanner: {
    backgroundColor: '#2A1200',
    borderWidth: 1,
    borderColor: colors.accentCoral,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flashBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  flashBannerIcon: {
    fontSize: 16,
  },
  flashBannerLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accentCoral,
    letterSpacing: 1,
  },
  flashCountdown: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  pinnedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  pinnedThumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinnedThumbIcon: {
    fontSize: 28,
  },
  pinnedInfo: {
    flex: 1,
  },
  pinnedName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
    flexWrap: 'wrap',
  },
  livePrice: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#1E3A1E',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    fontSize: 10,
    color: colors.successGreen,
    fontWeight: '700',
  },
  flashBadge: {
    backgroundColor: '#2A1200',
    borderWidth: 1,
    borderColor: '#F5A623',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  flashBadgeText: {
    fontSize: 10,
    color: '#F5A623',
    fontWeight: '700',
  },
  stockText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  buyBtnGroup: {
    alignItems: 'center',
    gap: 6,
  },
  buyBtn: {
    backgroundColor: colors.accentCoral,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    justifyContent: 'center',
  },
  buyBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  addToCartBtn: {
    borderWidth: 1,
    borderColor: colors.accentCoral,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  addToCartText: {
    color: colors.accentCoral,
    fontSize: 11,
    fontWeight: '700',
  },
  chatContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chatList: {
    flex: 1,
  },
  chatContent: {
    padding: 12,
    paddingBottom: 4,
  },
  chatRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  chatUser: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.brandPurple,
  },
  chatMsg: {
    fontSize: 12,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    gap: 10,
  },
  chatInput: {
    flex: 1,
    height: 40,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    fontSize: 13,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.brandPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {
    color: '#fff',
    fontSize: 16,
  },
  // Cart Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  cartSheet: {
    backgroundColor: colors.bottomNav,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cartClose: {
    color: colors.textSecondary,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyCartText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cartItemName: {
    color: colors.textPrimary,
    fontSize: 13,
    flex: 1,
    marginRight: 8,
  },
  cartItemPrice: {
    color: colors.accentCoral,
    fontSize: 13,
    fontWeight: '700',
  },
  cartDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 12,
  },
  cartTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cartTotalLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '700',
  },
  cartTotalValue: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  checkoutBtn: {
    backgroundColor: colors.accentCoral,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
