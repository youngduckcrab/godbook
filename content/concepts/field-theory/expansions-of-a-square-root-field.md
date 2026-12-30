---
title: 제곱근을 붙인 체의 국소 전개
title_en: Local Expansions of a Field with a Square Root Adjoined
aliases: [국소 전개, 제곱근이 든 식의 극과 유수, 무한대에서의 전개, local expansion, order and residue in a quadratic function field]
kind: theorem
field: field-theory
msc: ["12H05", "14H05"]
level: undergrad
summary: 다항식의 제곱근을 붙인 체를 원점 둘레의 작은 원판 위의 유리형 함수의 체 안으로 옮기는 방법을 유한한 점과 무한대마다 적는다. 옮긴 함수의 원점에서의 차수와 유수로 이 체의 원소의 극과 유수를 정하고, 미분한 원소의 유수가 0 이고 로그 미분의 유수가 차수와 같다는 것을 보인다.
requires: [square-root-field-of-a-polynomial, derivation-of-a-ring, derivations-on-a-rational-function-field, order-at-an-irreducible-polynomial, partial-fractions-over-a-field, field-of-meromorphic-functions, meromorphic-function, extension-field, ring-homomorphism, algebraically-closed-field, complex-derivative, complex-plane-as-metric-space, holomorphic-logarithm-and-roots, simply-connected-regions-examples, zeros-of-holomorphic-functions, pole-and-its-order, residue, residue-of-logarithmic-derivative, termwise-differentiation-of-laurent-series]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.4.3절, Theorem 2.15 와 그 뒤의 설명, p. 18–19"
    checked: original
    note: "출처는 일반의 대수적인 원소가 무한대에서 분수 지수의 급수로 전개된다는 정리를 증명 없이 적는다. 이 항목은 제곱근 하나의 경우에 유한한 점까지 모두, 지수가 정수가 되도록 변수를 바꾼 전개를 정칙 제곱근으로 직접 만들고 차수와 유수를 덧붙인다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{C}(z)$, $P$, $d = \deg P \ge 1$과 $w$로 $P$의 제곱근을 붙인 체 $L$, 켤레 $\sigma$는 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 것이다. 특히 $P$는 제곱 인수가 없다. $\operatorname{Mer}(G)$와 좌표함수, 점에서 정칙이라는 말은 [[field-of-meromorphic-functions|유리형 함수의 체]], 열린 공 $B(0, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]], 유수 $\operatorname{Res}$는 [[residue|유수]], 다항식의 말과 $\operatorname{ord}_\alpha$는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]와 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 것이다. $B(0, r)$의 좌표함수는 $z$와 구별하여 $s$로 쓴다.

**뒤집은 다항식.** $A \in \mathbb{C}[z]$, $A \ne 0$이고 $n = \deg A$일 때, $A = \sum_{j=0}^{n} a_jz^j$이면 $A^\infty = \sum_{j=0}^{n} a_jz^{n-j}$로 쓴다. $A^\infty(0) = a_n \ne 0$이고, $0$이 아닌 복소수 $\xi$에서 $A(\xi^{-1}) = \xi^{-n}A^\infty(\xi)$이다.

**국소 전개.** $r > 0$이고 $\varphi : L \to \operatorname{Mer}(B(0, r))$가 $\mathbb{C}$의 원소를 고정하는 [[ring-homomorphism|환 준동형]]이라 하자. 정칙함수 $g : B(0, r) \to \mathbb{C}$가 있어 다음 가운데 하나일 때 $\varphi$를 $L$의 **국소 전개**(local expansion)라 한다. $\alpha$는 복소수이다.

- (가) $P(\alpha) \ne 0$이고 $\varphi(z) = \alpha + s$, $\varphi(w) = g$이다.
- (나) $P(\alpha) = 0$이고 $\varphi(z) = \alpha + s^2$, $\varphi(w) = sg$이다.
- (다) $d = 2m$이 짝수이고 $\varphi(z) = s^{-1}$, $\varphi(w) = s^{-m}g$이다.
- (라) $d$가 홀수이고 $\varphi(z) = s^{-2}$, $\varphi(w) = s^{-d}g$이다.

(가)와 (나)는 **점 $\alpha$에서의** 국소 전개, (다)와 (라)는 **무한대에서의** 국소 전개라 한다. (가)와 (다)에서 $e = 1$, (나)와 (라)에서 $e = 2$로 둔다.

**차수와 유수.** $F \in \operatorname{Mer}(B(0, r))$, $F \ne 0$이면, $F = s^nu$이고 $u$가 $0$에서 정칙이며 $u(0) \ne 0$인 정수 $n$과 $u \in \operatorname{Mer}(B(0, r))$가 정확히 하나씩 있다. $n$을 $F$의 **$0$에서의 차수**라 한다. $\varphi$가 국소 전개이고 $x \in L$일 때 다음과 같이 정한다.

- $x \ne 0$이면 $\operatorname{ord}_\varphi(x)$는 $\varphi(x)$의 $0$에서의 차수이다. $x = 0$이거나 $\operatorname{ord}_\varphi(x) \ge 0$이면 $x$가 **$\varphi$에서 극이 없다**고 한다.
- $\operatorname{res}_\varphi(x)$는 $\varphi(x)\,\varphi(z)'$의 $0$에서의 유수이다. $\varphi(z)'$은 $s$에 관한 미분, 곧 $\operatorname{Mer}(B(0, r))$에서의 미분이다. $0$이 아닌 점에서 정칙이도록 작은 공으로 제한하여 유수를 정하고, 그 값은 공에 따르지 않는다.

다음이 성립한다. $\varphi$는 국소 전개이고 $x, y \in L$이다.

1. (있고 많아야 둘이다)
   - (i) 모든 복소수 $\alpha$와 무한대에서 국소 전개가 있다. 국소 전개는 단사이고 $g(0) \ne 0$이다.
   - (ii) $\varphi \circ \sigma$도 같은 점에서의 국소 전개이고, $x \ne 0$이면 $\operatorname{ord}_{\varphi \circ \sigma}(x) = \operatorname{ord}_\varphi(\sigma(x))$이다.
   - (iii) $\psi$가 $\varphi$와 같은 점에서의 국소 전개이면, 작은 공 $B(0, \rho)$로 제한할 때 $\psi$는 $\varphi$나 $\varphi \circ \sigma$와 같다. 따라서 $\operatorname{ord}_\psi$와 $\operatorname{res}_\psi$는 $\operatorname{ord}_\varphi$와 $\operatorname{res}_\varphi$이거나 $\operatorname{ord}_{\varphi \circ \sigma}$와 $\operatorname{res}_{\varphi \circ \sigma}$이다.
2. (차수의 계산)
   - (i) $x, y \ne 0$이면 $\operatorname{ord}_\varphi(xy) = \operatorname{ord}_\varphi(x) + \operatorname{ord}_\varphi(y)$이다. $\varphi$에서 극이 없는 원소의 합과 곱은 $\varphi$에서 극이 없다. $c \in \mathbb{C}$, $c \ne 0$이면 $\operatorname{ord}_\varphi(c) = 0$이다.
   - (ii) $f \in \mathbb{C}(z)$, $f \ne 0$이라 하자. $\varphi$가 $\alpha$에서의 국소 전개이면 $\operatorname{ord}_\varphi(f) = e \operatorname{ord}_\alpha(f)$이다. $\varphi$가 무한대에서의 국소 전개이고 $f = \dfrac{A}{B}$, $A, B \in \mathbb{C}[z]$이면 $\operatorname{ord}_\varphi(f) = e\,(\deg B - \deg A)$이다.
   - (iii) $\operatorname{ord}_\varphi(w)$는 (가), (나), (다), (라)에서 차례로 $0$, $1$, $-m$, $-d$이다.
3. (**미분의 비율**) $\varphi(x)' = \varphi(x')\,\varphi(z)'$이다.
4. (**유수의 계산**)
   - (i) $c \in \mathbb{C}$이면 $\operatorname{res}_\varphi(x + y) = \operatorname{res}_\varphi(x) + \operatorname{res}_\varphi(y)$이고 $\operatorname{res}_\varphi(cx) = c \operatorname{res}_\varphi(x)$이다.
   - (ii) $\operatorname{res}_\varphi(x') = 0$이다.
   - (iii) $x \ne 0$이면 $\operatorname{res}_\varphi\Bigl(\dfrac{x'}{x}\Bigr) = \operatorname{ord}_\varphi(x)$이다.
   - (iv) $\nu$가 $\varphi(z)'$의 $0$에서의 차수일 때, $x \ne 0$이고 $\operatorname{ord}_\varphi(x) + \nu \ge 0$이면 $\operatorname{res}_\varphi(x) = 0$이다.
5. ($1/w$의 차수) (4)의 (iv)의 $\nu$는 (가), (나), (다), (라)에서 차례로 $0$, $1$, $-2$, $-3$이다. 따라서 $\operatorname{ord}_\varphi\Bigl(\dfrac{1}{w}\Bigr) + \nu$는 차례로 $0$, $0$, $m - 2$, $d - 3$이다.
:::

:::english
Let $\mathbb{C}(z)$, $P$, $d = \deg P \ge 1$, the field $L$ obtained by adjoining the square root $w$ of $P$, and the conjugation $\sigma$ be as in the item on that field; in particular $P$ is squarefree. The coordinate function of $B(0, r)$ is written $s$ to distinguish it from $z$.

**Reversed polynomial.** For $A \in \mathbb{C}[z]$, $A \ne 0$, $n = \deg A$ and $A = \sum_{j=0}^{n} a_jz^j$, write $A^\infty = \sum_{j=0}^{n} a_jz^{n-j}$. Then $A^\infty(0) = a_n \ne 0$, and $A(\xi^{-1}) = \xi^{-n}A^\infty(\xi)$ for every nonzero complex number $\xi$.

**Local expansion.** Let $r > 0$ and let $\varphi : L \to \operatorname{Mer}(B(0, r))$ be a ring homomorphism fixing the elements of $\mathbb{C}$. We call $\varphi$ a local expansion of $L$ if there is a holomorphic function $g : B(0, r) \to \mathbb{C}$ such that one of the following holds, where $\alpha$ is a complex number.

- (a) $P(\alpha) \ne 0$ and $\varphi(z) = \alpha + s$, $\varphi(w) = g$.
- (b) $P(\alpha) = 0$ and $\varphi(z) = \alpha + s^2$, $\varphi(w) = sg$.
- (c) $d = 2m$ is even and $\varphi(z) = s^{-1}$, $\varphi(w) = s^{-m}g$.
- (d) $d$ is odd and $\varphi(z) = s^{-2}$, $\varphi(w) = s^{-d}g$.

In cases (a) and (b) it is a local expansion at the point $\alpha$, in cases (c) and (d) a local expansion at infinity. Put $e = 1$ in (a) and (c), and $e = 2$ in (b) and (d).

**Order and residue.** If $F \in \operatorname{Mer}(B(0, r))$ and $F \ne 0$, there are exactly one integer $n$ and exactly one $u \in \operatorname{Mer}(B(0, r))$, holomorphic at $0$ with $u(0) \ne 0$, such that $F = s^nu$. We call $n$ the order of $F$ at $0$. For a local expansion $\varphi$ and $x \in L$ we define the following.

- If $x \ne 0$, then $\operatorname{ord}_\varphi(x)$ is the order of $\varphi(x)$ at $0$. If $x = 0$ or $\operatorname{ord}_\varphi(x) \ge 0$, we say that $x$ has no pole at $\varphi$.
- $\operatorname{res}_\varphi(x)$ is the residue at $0$ of $\varphi(x)\,\varphi(z)'$. Here $\varphi(z)'$ is the derivative with respect to $s$, that is, in $\operatorname{Mer}(B(0, r))$. The residue is taken after restricting to a small ball in which the function is holomorphic away from $0$, and its value does not depend on the ball.

The following hold. Here $\varphi$ is a local expansion and $x, y \in L$.

1. (Existence, and at most two)
   - (i) There is a local expansion at every complex number $\alpha$ and at infinity. Local expansions are injective, and $g(0) \ne 0$.
   - (ii) $\varphi \circ \sigma$ is again a local expansion at the same point, and $\operatorname{ord}_{\varphi \circ \sigma}(x) = \operatorname{ord}_\varphi(\sigma(x))$ for $x \ne 0$.
   - (iii) If $\psi$ is a local expansion at the same point as $\varphi$, then after restriction to a small ball $B(0, \rho)$, $\psi$ equals $\varphi$ or $\varphi \circ \sigma$. Hence $\operatorname{ord}_\psi$ and $\operatorname{res}_\psi$ are either $\operatorname{ord}_\varphi$ and $\operatorname{res}_\varphi$, or $\operatorname{ord}_{\varphi \circ \sigma}$ and $\operatorname{res}_{\varphi \circ \sigma}$.
2. (Computing orders)
   - (i) If $x, y \ne 0$, then $\operatorname{ord}_\varphi(xy) = \operatorname{ord}_\varphi(x) + \operatorname{ord}_\varphi(y)$. Sums and products of elements without a pole at $\varphi$ have no pole at $\varphi$. If $c \in \mathbb{C}$ and $c \ne 0$, then $\operatorname{ord}_\varphi(c) = 0$.
   - (ii) Let $f \in \mathbb{C}(z)$, $f \ne 0$. If $\varphi$ is a local expansion at $\alpha$, then $\operatorname{ord}_\varphi(f) = e \operatorname{ord}_\alpha(f)$. If $\varphi$ is a local expansion at infinity and $f = \dfrac{A}{B}$ with $A, B \in \mathbb{C}[z]$, then $\operatorname{ord}_\varphi(f) = e\,(\deg B - \deg A)$.
   - (iii) $\operatorname{ord}_\varphi(w)$ is $0$, $1$, $-m$, $-d$ in cases (a), (b), (c), (d) respectively.
3. (Change of derivation) $\varphi(x)' = \varphi(x')\,\varphi(z)'$.
4. (Computing residues)
   - (i) For $c \in \mathbb{C}$, $\operatorname{res}_\varphi(x + y) = \operatorname{res}_\varphi(x) + \operatorname{res}_\varphi(y)$ and $\operatorname{res}_\varphi(cx) = c \operatorname{res}_\varphi(x)$.
   - (ii) $\operatorname{res}_\varphi(x') = 0$.
   - (iii) If $x \ne 0$, then $\operatorname{res}_\varphi\Bigl(\dfrac{x'}{x}\Bigr) = \operatorname{ord}_\varphi(x)$.
   - (iv) Let $\nu$ be the order of $\varphi(z)'$ at $0$. If $x \ne 0$ and $\operatorname{ord}_\varphi(x) + \nu \ge 0$, then $\operatorname{res}_\varphi(x) = 0$.
5. (Order of $1/w$) The number $\nu$ of (4)(iv) is $0$, $1$, $-2$, $-3$ in cases (a), (b), (c), (d) respectively. Hence $\operatorname{ord}_\varphi\Bigl(\dfrac{1}{w}\Bigr) + \nu$ is $0$, $0$, $m - 2$, $d - 3$ respectively.
:::

## 직관

유리함수의 적분에서는 분모의 근마다 극과 유수를 보았습니다. 제곱근이 든 식에서도 같은 일을 하려면 한 점 가까이에서 그 식을 로랑 급수로 써야 합니다. $P(\alpha) \ne 0$이면 $\alpha$ 가까이에서 제곱근 하나를 고르면 됩니다. 고르는 방법이 둘이므로 전개도 둘입니다.

$P(\alpha) = 0$이면 $\sqrt{z - \alpha}$가 나타나 정수 지수의 급수가 되지 않습니다. 변수를 $z = \alpha + s^2$으로 바꾸면 $\sqrt{z - \alpha}$가 $s$가 되어 문제가 없어집니다. 무한대도 하나의 점으로 다룹니다. $z = \dfrac{1}{s}$로 바꾸되, $P$의 차수가 홀수이면 $\sqrt{z}$가 남으므로 $z = \dfrac{1}{s^2}$으로 바꿉니다.

변수를 바꾸면 미분도 바뀝니다. $x' = \dfrac{dx}{dz}$이고 $\dfrac{dx}{ds} = \dfrac{dx}{dz} \cdot \dfrac{dz}{ds}$이므로 비율 $\varphi(z)'$이 곱해집니다. (3)이 그 식입니다. 유수를 정할 때 이 비율을 미리 곱해 두는 까닭은, 적분할 때 뜻이 있는 것이 함수 $x$가 아니라 $x\,dz$이기 때문입니다. 그렇게 정해야 (4)의 (ii)와 (iii)이 모든 점에서 같은 꼴이 됩니다.

(5)는 뒤에서 쓸 셈입니다. $\dfrac{dz}{w}$는 유한한 점에서 극이 없고, 무한대에서도 $d \ge 3$이면 $m - 2 \ge 0$이거나 $d - 3 \ge 0$이므로 극이 없습니다. $d$가 $1$이나 $2$이면 무한대에 극이 있습니다.

## 증명

:::idea
$z$를 보낼 곳을 정하면 유리함수체에서 나가는 준동형이 정해지고, $w$를 보낼 곳은 정칙 제곱근으로 만든다. 미분의 비율은 $\mathbb{C}$, $z$, $w$에서만 확인하면 된다.
:::

:::hint
(나)에서 $P = (z - \alpha)P_1$로 두면 $P(\alpha + s^2)$은 $s^2$과 무엇의 곱입니까?
:::

:::hint
(3)의 양쪽을 $x$의 함수로 보면 둘 다 $\varphi$를 따르는 미분입니다.
:::

:::proof
**0에서의 차수.** $F \in \operatorname{Mer}(B(0, r))$, $F \ne 0$이라 하자. $F$가 $0$에서 정칙이고 $F(0) \ne 0$이면 $n = 0$으로 둔다. $F(0) = 0$이면, $F$를 작은 공으로 제한한 것은 영함수가 아니므로(유리형 함수의 체의 (3)) [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)가 성립하고, 그 중복도를 $n$이라 한다. $0$이 $F$의 위수 $m_0$인 극이면 $n = -m_0$으로 둔다([[pole-and-its-order|극과 극의 위수]]의 (1)). 어느 경우에나 $u = s^{-n}F$는 $0$에서 정칙이고 $u(0) \ne 0$이다. $s^nu = s^{n_1}u_1$이고 $n > n_1$이면 $s^{n-n_1}u = u_1$의 $0$에서의 값이 $0$이 되어 모순이므로 $n$과 $u$는 하나뿐이다. $F_1 = s^{n_1}u_1$이면 $FF_1 = s^{n+n_1}uu_1$이므로 곱의 차수는 차수의 합이다. $F$가 $0$에서 정칙인 것은 정확히 $n \ge 0$일 때이다. $n < 0$이면 $s^{-n}F = u$의 $0$에서의 값이 $0$이 아니므로 $F$가 $0$에서 정칙일 수 없기 때문이다.

$F$의 극은 $B(0, r)$ 안에 집적점을 갖지 않으므로([[meromorphic-function|유리형 함수]]) 작은 공 $B(0, \rho)$에서 $F$는 $0$이 아닌 모든 점에서 정칙이다. 유수의 (2)에 의해 $0$에서의 유수는 $\rho$에 따르지 않는다.

**1의 (i).** 네 경우에 다음과 같이 다항식 $h$와 지수를 정한다. (나)에서는 $P$에 제곱 인수가 없으므로 $P = (z - \alpha)P_1$, $P_1(\alpha) \ne 0$이다.

- (가) $\zeta = \alpha + s$, $h = P(\alpha + s)$, $\eta = 1$.
- (나) $\zeta = \alpha + s^2$, $h = P_1(\alpha + s^2)$, $\eta = s$.
- (다) $\zeta = s^{-1}$, $h = P^\infty(s)$, $\eta = s^{-m}$.
- (라) $\zeta = s^{-2}$, $h = P^\infty(s^2)$, $\eta = s^{-d}$.

$h$는 정칙이고 $h(0)$은 차례로 $P(\alpha)$, $P_1(\alpha)$, $P^\infty(0)$, $P^\infty(0)$이므로 $0$이 아니다. $h$가 값 $0$을 갖지 않는 $B(0, r)$를 잡으면, [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)과 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 거듭제곱근]]의 (5)에 의해 $g^2 = h$인 정칙함수 $g$가 있다. $P$에 $\zeta$를 넣은 $P(\zeta)$는 (가) $h$, (나) $s^2h$, (다) $s^{-2m}h$, (라) $s^{-2d}h$이므로 모두 $(\eta g)^2$이다.

$\zeta$는 상수함수가 아니고 $\mathbb{C}$는 대수적으로 닫혀 있으므로 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (2)의 (ii)에 의해 $\zeta$는 $\mathbb{C}$ 위에서 초월적이다. 따라서 $\mathbb{C}(\zeta) \subseteq \operatorname{Mer}(B(0, r))$는 $\zeta$의 유리함수체이고, [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (3)의 (ii)에 의해 $\mathbb{C}$의 원소를 고정하고 $z$를 $\zeta$로 보내는 환 준동형 $\theta : \mathbb{C}(z) \to \operatorname{Mer}(B(0, r))$가 있다. $\theta(P) = P(\zeta) = (\eta g)^2$이므로 다항식의 제곱근을 붙인 체의 (2)의 (ii)에 의해 $\theta$를 늘이고 $w$를 $\eta g$로 보내는 $\varphi$가 있다. 이것이 국소 전개이다.

거꾸로 $\varphi$가 아무 국소 전개이면 $\varphi(w)^2 = P(\varphi(z))$에서 $g^2 = h$이므로 $g(0)^2 = h(0) \ne 0$이다. 체 사이의 준동형이고 $\varphi(1) = 1$이므로 $\varphi$는 [[extension-field|단사]]이다.

**1의 (ii).** $\varphi \circ \sigma$는 $z$를 $\varphi(z)$로, $w$를 $-\varphi(w)$로 보내므로 $g$를 $-g$로 바꾼 국소 전개이다. 차수의 등식은 정의이다.

**1의 (iii).** $\varphi$의 $g$와 $\psi$의 $g_1$을 둘 다 작은 쪽 공 $B(0, \rho)$로 제한한다. 위에서 본 대로 $g^2 = h = g_1^2$이므로 체 $\operatorname{Mer}(B(0, \rho))$에서 $(g - g_1)(g + g_1) = 0$이고, $g_1 = g$이거나 $g_1 = -g$이다. 제한한 $\psi$와 $\varphi$는 $\mathbb{C}$의 원소와 $z$에서 같으므로 $\mathbb{C}(z)$에서 같고, 다항식의 제곱근을 붙인 체의 (2)의 (ii)의 유일성에 의해 제한한 $\psi$는 제한한 $\varphi$이거나 제한한 $\varphi \circ \sigma$이다. $0$에서의 차수와 유수는 제한해도 같다.

**2의 (i).** 곱은 앞에서 본 것이고, $0$에서 정칙인 원소 전체는 부분환이다(유리형 함수의 체의 (1)의 (ii)). $c$는 $0$에서의 값이 $c \ne 0$인 상수함수이다.

**2의 (ii).** $A \in \mathbb{C}[z]$, $A \ne 0$이라 하자. $\varphi$가 $\alpha$에서의 국소 전개이고 $n = \operatorname{ord}_\alpha(A)$이면 $A = (z - \alpha)^nA_1$, $A_1(\alpha) \ne 0$이다. $\varphi(z - \alpha) = s^e$이므로 $\varphi(A) = s^{en}A_1(\alpha + s^e)$이고 차수는 $en$이다. $\varphi$가 무한대에서의 국소 전개이면 $\varphi(A) = A(s^{-e}) = s^{-e\deg A}A^\infty(s^e)$이고 차수는 $-e \deg A$이다. $f = \dfrac{A}{B}$이면 두 차수의 차이다.

**2의 (iii).** $\varphi(w) = \eta g$이고 $g(0) \ne 0$이다.

**3.** $x$를 $\varphi(x)'$으로 보내는 함수와 $\varphi(x')\,\varphi(z)'$으로 보내는 함수는 둘 다 $\varphi$를 따르는 미분 $L \to \operatorname{Mer}(B(0, r))$이다. 두 함수의 값이 같은 $x$ 전체를 $T$라 하면, [[derivation-of-a-ring|환의 미분]]의 (7)의 (i)에 의해 $T$는 $L$의 부분체이다. $c \in \mathbb{C}$에서 두 값은 모두 $0$이고, $z' = 1$이므로 $z$에서 두 값은 모두 $\varphi(z)'$이다. 따라서 $\mathbb{C}(z) \subseteq T$이다. $\varphi$를 따르는 미분 $D$는 $D(P) = D(w^2) = 2\varphi(w)D(w)$를 만족하고 $\varphi(w) \ne 0$이므로 $D(w)$는 $D(P)$로 정해진다. $P \in T$이므로 $w \in T$이고, $T = L$이다.

**4의 (i).** 유수의 (3)이다.

**4의 (ii).** (3)에 의해 $\operatorname{res}_\varphi(x')$은 $\varphi(x)'$의 $0$에서의 유수이다. $\varphi(x)$가 $0$ 밖에서 정칙인 작은 공에서 [[termwise-differentiation-of-laurent-series|로랑 급수의 항별 미분]]의 (4)와 (1)을 쓰면 도함수의 $s^{-1}$의 계수는 $0$이다.

**4의 (iii).** (3)에 의해 $\varphi\Bigl(\dfrac{x'}{x}\Bigr)\varphi(z)' = \dfrac{\varphi(x)'}{\varphi(x)}$이다. $n = \operatorname{ord}_\varphi(x)$라 하자. $n > 0$이면 $0$은 $\varphi(x)$의 중복도 $n$인 영점이고, $n < 0$이면 위수 $-n$인 극이므로 [[residue-of-logarithmic-derivative|로그 미분의 유수]]의 (1)의 (iii)과 (2)의 (iii)에 의해 유수는 $n$이다. $n = 0$이면 $\dfrac{\varphi(x)'}{\varphi(x)}$는 $0$에서 정칙이므로 유수는 $0$이다.

**4의 (iv).** $\varphi(x)\,\varphi(z)'$의 $0$에서의 차수는 $\operatorname{ord}_\varphi(x) + \nu \ge 0$이므로 이 함수는 $0$에서 정칙이고, 유수의 (4)에 의해 유수는 $0$이다.

**5.** $\varphi(z)'$은 차례로 $1$, $2s$, $-s^{-2}$, $-2s^{-3}$이다. (2)의 (iii)에 의해 $\operatorname{ord}_\varphi\Bigl(\dfrac{1}{w}\Bigr)$은 차례로 $0$, $-1$, $m$, $d$이므로 합은 $0$, $0$, $m - 2$, $d - 3$이다.
:::

## 예시와 반례

:::example[P = z² + 1 의 무한대]
$d = 2$, $m = 1$이므로 $\varphi(z) = \dfrac{1}{s}$이고 $\varphi(w) = \dfrac{g}{s}$, $g(s)^2 = 1 + s^2$입니다. $g(0) = 1$인 쪽을 고르면
$$
\begin{aligned}
\varphi\Bigl(\frac{1}{w}\Bigr)\varphi(z)' &= \frac{s}{g} \cdot \Bigl(-\frac{1}{s^2}\Bigr) \\
&= -\frac{1}{s\,g(s)}
\end{aligned}
$$
이므로 $\operatorname{res}_\varphi\Bigl(\dfrac{1}{w}\Bigr) = -1$입니다. $g(0) = -1$인 쪽을 고른 국소 전개에서는 $1$입니다. $u = z + w$는 첫째 전개에서 차수가 $-1$이고, $\dfrac{u'}{u} = \dfrac{1}{w}$이므로 (4)의 (iii)과 맞습니다.
:::

:::example[P = z³ + 1 의 무한대]
$d = 3$이므로 $\varphi(z) = s^{-2}$, $\varphi(w) = s^{-3}g$이고 $g(s)^2 = 1 + s^6$입니다. $z$의 차수는 $-2$, $w$의 차수는 $-3$입니다.
$$
\varphi\Bigl(\frac{1}{w}\Bigr)\varphi(z)' = \frac{s^3}{g} \cdot \frac{-2}{s^3} = -\frac{2}{g}
$$
이므로 $0$에서 정칙이고 $d - 3 = 0$과 맞습니다.
:::

:::counterexample[비율을 곱하지 않으면 미분의 유수가 0 이 아닐 수 있다]
$P = z$이고 $\varphi$가 $0$에서의 국소 전개이면 $\varphi(z) = s^2$, $g(s)^2 = 1$이므로 $\varphi(w) = s$인 쪽을 고를 수 있습니다. $w' = \dfrac{1}{2w}$이므로 $\varphi(w') = \dfrac{1}{2s}$이고, 이 함수만의 $0$에서의 유수는 $\dfrac{1}{2}$입니다. 비율 $\varphi(z)' = 2s$를 곱하면 $1$이 되어 $\operatorname{res}_\varphi(w') = 0$입니다.
:::

## 확인 질문

:::check[P(α) = 0 인 점에서 z − α 의 차수는 왜 1 이 아니라 2 인가?]
$\varphi(z - \alpha) = s^2$이기 때문입니다. 이 점에서 차수가 $1$인 것은 $w$입니다. $w^2 = P$이고 $P$는 $\alpha$에서 $z - \alpha$를 한 번만 인수로 가지므로 $2 \operatorname{ord}_\varphi(w) = \operatorname{ord}_\varphi(P) = 2 \cdot 1$과 맞습니다.
:::

:::check[d = 4 이면 1/w 의 모든 유수가 0 인 까닭은?]
(5)에서 $\operatorname{ord}_\varphi\Bigl(\dfrac{1}{w}\Bigr) + \nu$는 유한한 점에서 $0$이고 무한대에서 $m - 2 = 0$입니다. 모두 $0$ 이상이므로 (4)의 (iv)에 의해 유수가 모두 $0$입니다.
:::
