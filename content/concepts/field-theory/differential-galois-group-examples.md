---
title: 미분 갈루아 군의 계산
title_en: Computing Differential Galois Groups
aliases: [미분 갈루아 군의 예, 지수함수와 로그의 미분 갈루아 군, examples of differential Galois groups]
kind: proposition
field: field-theory
msc: ["12H05", "34M50"]
level: undergrad
summary: 일계 방정식의 미분 갈루아 군은 곱셈군 전체이거나 거듭제곱하면 1 이 되는 상수의 유한군이고, 원시함수를 붙이는 방정식의 군은 자명하거나 상수의 덧셈군이다. 유리함수체 위에서 거듭제곱 함수와 지수함수, 로그, 사인과 코사인의 방정식의 군을 구하고 지수함수의 중간 미분체를 모두 찾는다.
requires: [differential-galois-group, differential-galois-correspondence, fixed-field-of-the-differential-galois-group, picard-vessiot-extension, coordinate-ring-of-invertible-matrices, differential-constants, differential-field-examples, algebraically-closed-field, roots-of-unity, order-divides-group-order, derivative-of-complex-exponential, addition-law-of-complex-exponential, picard-vessiot-extension-from-solutions]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Examples 1.3.3, p.11; Examples 1.3.7, pp.12–13; Example 1.3.11, p.14"
    checked: original
    note: "일계 방정식의 군이 곱셈군의 닫힌 부분군이라는 것과, y′ = (α/z)y 와 y′ = y 의 군이 출처의 예와 같다. 이 항목은 바닥 체를 일반으로 두어 (1)과 (3)으로 적고, 유리함수체에서의 조건을 0 에서의 값과 차수로 증명한다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.1절, p.9"
    checked: original
    note: "출처는 함수로 된 미분체에 그 체에 속하지 않는 적분을 붙인 확대의 군이 언제나 복소수의 덧셈군과 동형이라고 증명 없이 적는다. (3)의 (ii)에서 상수체가 복소수체인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Aut}^{\delta}$, $\Gamma_F$, $\sigma_g$는 [[differential-galois-group|미분 갈루아 군]], 피카르–베시오 확대와 그것을 생성하는 기본해 행렬은 [[picard-vessiot-extension|피카르–베시오 확대]]의 것이다. $\mu_m$은 [[roots-of-unity|1 의 n제곱근]]의 것이다. $K$는 표수가 $0$이고 $C = \operatorname{Const}(K)$가 [[algebraically-closed-field|대수적으로 닫힌 체]]인 미분체이다. $C$의 원소가 성분인 $1 \times 1$ 가역행렬을 $C^{\times}$의 원소로 본다. $\mathbb{C}(z)$는 $\mathbb{C}$ 위의 $z$의 유리함수체에 $\mathbb{C}$의 원소의 미분이 $0$이고 $z' = 1$인 미분을 준 것이고, 그 상수체는 $\mathbb{C}$이다([[differential-field-examples|미분체의 예]]의 (1)).

다음이 성립한다.

1. (일계 방정식) $a \in K$이고 $E$가 $K$ 위의 $y' = ay$의 피카르–베시오 확대이며 $y \in E$가 $y \ne 0$, $y' = ay$를 만족한다고 하자. $F = \begin{pmatrix} y \end{pmatrix}$이고 $E = K(y)$이다.
   - (i) $u' = mau$인 자연수 $m$과 $0$이 아닌 $u \in K$가 없으면 $\Gamma_F = C^{\times}$이고 $y$는 $K$ 위에서 초월적이다.
   - (ii) 그런 $m$과 $u$가 있으면, 그런 $m$ 가운데 가장 작은 것에 대하여 $y^m \in K$이고 $\Gamma_F = \{c \in C : c^m = 1\}$이며 이 군의 위수는 $m$이다.
2. (유리함수체 위의 일계 방정식) $K = \mathbb{C}(z)$이고 $\alpha \in \mathbb{C}$라 하자.
   - (i) $\alpha \ne 0$이면 $y' = \alpha y$의 군은 $\mathbb{C}^{\times}$이다.
   - (ii) $y' = \dfrac{\alpha}{z}\,y$의 군은, $m\alpha \in \mathbb{Z}$인 자연수 $m$이 없으면 $\mathbb{C}^{\times}$이고, 있으면 그 가운데 가장 작은 $m$에 대하여 $\mu_m$이다.
3. (원시함수) $a \in K$, $A = \begin{pmatrix} 0 & a \\ 0 & 0 \end{pmatrix}$이고 $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대라 하자. $\eta' = a$인 $\eta \in E$가 있어 $F = \begin{pmatrix} 1 & \eta \\ 0 & 1 \end{pmatrix}$이 $E$를 생성하는 기본해 행렬이고 $E = K(\eta)$이다.
   - (i) $u' = a$인 $u \in K$가 있으면 $E = K$이고 $\Gamma_F = \{I_2\}$이다.
   - (ii) 그런 $u$가 없으면 $\eta$는 $K$ 위에서 초월적이고
     $$
     \Gamma_F = \left\{\begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix} : c \in C\right\}
     $$
     이다. 이 군은 덧셈군 $(C, +)$와 동형이다.
   - (iii) $K = \mathbb{C}(z)$이고 $a = \dfrac{1}{z}$이면 (ii)의 경우이다.
4. (사인과 코사인의 방정식) $K = \mathbb{C}(z)$, $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이고, $E$가 $w' = iw$의 피카르–베시오 확대이며 $w \in E$가 $w \ne 0$, $w' = iw$를 만족한다고 하자. $s = \frac{1}{2}(w + w^{-1})$, $t = \frac{1}{2i}(w - w^{-1})$로 두면 $s^2 + t^2 = 1$이고, $E$는 $Y' = AY$의 피카르–베시오 확대이며, 다음 두 행렬이 이것을 생성하는 기본해 행렬이다.
   $$
   \begin{aligned}
   F_1 &= \begin{pmatrix} w & w^{-1} \\ iw & -iw^{-1} \end{pmatrix}, \\
   F_2 &= \begin{pmatrix} s & t \\ -t & s \end{pmatrix}
   \end{aligned}
   $$
   그 군은 다음과 같다.
   $$
   \begin{aligned}
   &\Gamma_{F_1} = \left\{\begin{pmatrix} c & 0 \\ 0 & c^{-1} \end{pmatrix} : c \in \mathbb{C}^{\times}\right\}, \\
   &\Gamma_{F_2} = \left\{\begin{pmatrix} p & r \\ -r & p \end{pmatrix} : \right. \\
   &\qquad\quad \left. p, r \in \mathbb{C},\ p^2 + r^2 = 1\right\}
   \end{aligned}
   $$
5. (지수함수의 중간 미분체) $K = \mathbb{C}(z)$이고 $E = K(y)$가 $y' = y$의 피카르–베시오 확대이며 $y \ne 0$, $y' = y$라 하자. $\mathbb{C}^{\times}$의 자리스키 닫힌 부분군은 $\mathbb{C}^{\times}$와 $\mu_m$($m$은 자연수)뿐이고, 중간 미분체는 $K$와 $K(y^m)$($m$은 자연수)뿐이다. $\mu_m$에 $K(y^m)$이, $\mathbb{C}^{\times}$에 $K$가 대응한다.
:::

:::english
Let $K$ be a differential field of characteristic $0$ whose field of constants $C = \operatorname{Const}(K)$ is algebraically closed. An invertible $1 \times 1$ matrix over $C$ is regarded as an element of $C^{\times}$. $\mathbb{C}(z)$ is the field of rational functions in $z$ over $\mathbb{C}$ with the derivation that is $0$ on $\mathbb{C}$ and has $z' = 1$; its field of constants is $\mathbb{C}$.

The following hold.

1. (First order equations) Let $a \in K$, let $E$ be a Picard–Vessiot extension of $K$ for $y' = ay$ and $y \in E$ with $y \ne 0$, $y' = ay$. Then $F = \begin{pmatrix} y \end{pmatrix}$ and $E = K(y)$.
   - (i) If there are no natural number $m$ and nonzero $u \in K$ with $u' = mau$, then $\Gamma_F = C^{\times}$ and $y$ is transcendental over $K$.
   - (ii) If there are such $m$ and $u$, then for the smallest such $m$ we have $y^m \in K$ and $\Gamma_F = \{c \in C : c^m = 1\}$, and this group has order $m$.
2. (First order equations over the rational functions) Let $K = \mathbb{C}(z)$ and $\alpha \in \mathbb{C}$.
   - (i) If $\alpha \ne 0$, the group of $y' = \alpha y$ is $\mathbb{C}^{\times}$.
   - (ii) The group of $y' = \dfrac{\alpha}{z}\,y$ is $\mathbb{C}^{\times}$ if there is no natural number $m$ with $m\alpha \in \mathbb{Z}$; otherwise it is $\mu_m$ for the smallest such $m$.
3. (Primitives) Let $a \in K$, $A = \begin{pmatrix} 0 & a \\ 0 & 0 \end{pmatrix}$ and $E$ a Picard–Vessiot extension of $K$ for $Y' = AY$. There is $\eta \in E$ with $\eta' = a$ such that $F = \begin{pmatrix} 1 & \eta \\ 0 & 1 \end{pmatrix}$ is a fundamental solution matrix generating $E$, and $E = K(\eta)$.
   - (i) If $u' = a$ for some $u \in K$, then $E = K$ and $\Gamma_F = \{I_2\}$.
   - (ii) If there is no such $u$, then $\eta$ is transcendental over $K$ and
     $$
     \Gamma_F = \left\{\begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix} : c \in C\right\}.
     $$
     This group is isomorphic to the additive group $(C, +)$.
   - (iii) For $K = \mathbb{C}(z)$ and $a = \dfrac{1}{z}$ we are in case (ii).
4. (The equation of sine and cosine) Let $K = \mathbb{C}(z)$, $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, let $E$ be a Picard–Vessiot extension for $w' = iw$ and $w \in E$ with $w \ne 0$, $w' = iw$. Put $s = \frac{1}{2}(w + w^{-1})$ and $t = \frac{1}{2i}(w - w^{-1})$. Then $s^2 + t^2 = 1$, $E$ is a Picard–Vessiot extension for $Y' = AY$, and the following two matrices are fundamental solution matrices generating it.
   $$
   \begin{aligned}
   F_1 &= \begin{pmatrix} w & w^{-1} \\ iw & -iw^{-1} \end{pmatrix}, \\
   F_2 &= \begin{pmatrix} s & t \\ -t & s \end{pmatrix}
   \end{aligned}
   $$
   Their groups are as follows.
   $$
   \begin{aligned}
   &\Gamma_{F_1} = \left\{\begin{pmatrix} c & 0 \\ 0 & c^{-1} \end{pmatrix} : c \in \mathbb{C}^{\times}\right\}, \\
   &\Gamma_{F_2} = \left\{\begin{pmatrix} p & r \\ -r & p \end{pmatrix} : \right. \\
   &\qquad\quad \left. p, r \in \mathbb{C},\ p^2 + r^2 = 1\right\}
   \end{aligned}
   $$
5. (Intermediate fields of the exponential) Let $K = \mathbb{C}(z)$ and let $E = K(y)$ be a Picard–Vessiot extension for $y' = y$ with $y \ne 0$, $y' = y$. The only Zariski closed subgroups of $\mathbb{C}^{\times}$ are $\mathbb{C}^{\times}$ and the $\mu_m$ ($m$ a natural number), and the only intermediate differential fields are $K$ and the $K(y^m)$ ($m$ a natural number). The field $K(y^m)$ corresponds to $\mu_m$, and $K$ to $\mathbb{C}^{\times}$.
:::

## 직관

미분 갈루아 군은 해가 얼마나 새로운 함수인지를 재는 자와 같습니다. $\sqrt{z}$는 $\mathbb{C}(z)$에 없지만 제곱하면 $z$가 되므로 군은 원소가 둘인 군입니다. 지수함수는 몇 번을 거듭제곱해도 유리함수가 되지 않으므로 군이 $\mathbb{C}^{\times}$ 전체입니다.

$y' = ay$에서는 해가 상수배만큼 자유로우므로 곱셈군이 나타나고, $\eta' = a$에서는 원시함수가 적분상수만큼 자유로우므로 덧셈군이 나타납니다. 한 변수 다항식의 근은 유한 개이므로 곱셈군 안의 자리스키 닫힌 부분군은 전체이거나 유한합니다. 덧셈군 안에서는 유한한 부분군이 $\{0\}$뿐이라 전체이거나 자명합니다. 그래서 원시함수는 $K$에 이미 있거나 $K$ 위에서 초월적입니다.

(4)에서는 같은 방정식을 두 기본해 행렬로 봅니다. 지수함수를 기저로 하면 대각행렬의 군이고, 사인과 코사인에 해당하는 $t$와 $s$를 기저로 하면 회전행렬 모양의 군입니다. 두 군은 켤레입니다.

## 증명

:::idea
일계 방정식과 원시함수의 군은 $C$의 원소 하나로 적히므로, 자리스키 닫혀 있다는 것에서 전체이거나 유한하다. 유한한 경우에 고정되는 원소를 찾으면 $K$ 안의 $u$가 나온다. 유리함수체에서 그런 $u$가 있는지는 분자와 분모를 다항식으로 쓰고 차수나 $0$에서의 값을 견주어 본다.
:::

:::hint
$\Gamma_F \subseteq C^{\times}$가 원소가 $r$개인 군이면 $y^r$은 $\sigma \in \operatorname{Aut}^{\delta}(E/K)$에 의해 어디로 가나요?
:::

:::proof
**1.** 피카르–베시오 확대의 (2)에 의해 $F = \begin{pmatrix} y \end{pmatrix}$는 $E$를 생성한다. 미분 갈루아 군의 (2)의 (i)과 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (5)의 (v)에 의해 $\Gamma_F$는 $C^{\times}$이거나 유한군이다.

*유한군인 경우.* $\Gamma_F$의 위수를 $r$이라 하자. $c \in \Gamma_F$이면 $c^r = 1$이고([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)) $T^r - 1$의 근은 $r$개 이하이므로 $\Gamma_F = \{c \in C : c^r = 1\}$이다. 모든 $c \in \Gamma_F$에서 $\sigma_c(y^r) = c^ry^r = y^r$이므로 [[fixed-field-of-the-differential-galois-group|미분 갈루아 군의 고정체]]의 (3)에 의해 $y^r \in K$이고, $(y^r)' = ray^r$이다. 곧 $m = r$, $u = y^r$이 (ii)의 조건을 만족한다.

(i) 그런 $m$과 $u$가 없으므로 $\Gamma_F = C^{\times}$이다. $y$의 궤도 $\{cy : c \in C^{\times}\}$는 무한집합이므로 미분 갈루아 군의 고정체의 (4)에 의해 $y$는 초월적이다.

(ii) $m$이 가장 작은 것이고 $u' = mau$, $u \ne 0$이라 하자. $(y^m)' = may^m$이므로 [[differential-constants|미분 상수]]의 (4)에 의해 $y^mu^{-1} \in C$이고 $y^m \in K$이다. $c \in \Gamma_F$이면 $y^m = \sigma_c(y^m) = c^my^m$이므로 $c^m = 1$이다. 따라서 $\Gamma_F$는 유한하고 그 위수 $r$은 $m$ 이하이다. 위에서 $r$도 (ii)의 조건을 만족하는 자연수이므로 $m \le r$이다. 따라서 $r = m$이다.

**2.** (i) $u \in \mathbb{C}(z)$가 $0$이 아니고 $u' = m\alpha u$라 하자. $u = p/q$, $p, q \in \mathbb{C}[z]$로 쓰면
$$
p'q - pq' = m\alpha\,pq
$$
이다. 오른쪽은 차수가 $\deg p + \deg q$이고, 왼쪽은 $0$이거나 차수가 그보다 작다. 모순이므로 (1)의 (i)의 경우이다.

(ii) $m$이 자연수일 때 $u' = \dfrac{m\alpha}{z}u$인 $0$이 아닌 $u \in \mathbb{C}(z)$가 있는 것이 정확히 $m\alpha \in \mathbb{Z}$일 때임을 보이면 (1)에서 나온다. $m\alpha = k \in \mathbb{Z}$이면 $u = z^k$이 그것이다. 거꾸로 그런 $u$가 있으면 $u = z^kp/q$로 쓴다. $k \in \mathbb{Z}$이고 $p, q \in \mathbb{C}[z]$는 $p(0)q(0) \ne 0$이다. $u'/u$의 식에 $zpq$를 곱하면
$$
(k - m\alpha)\,pq + z\,(p'q - pq') = 0
$$
이고, $z = 0$에서 $(k - m\alpha)p(0)q(0) = 0$이다. 따라서 $m\alpha = k$이다.

**3.** $E$를 생성하는 기본해 행렬 $B$를 잡자. $B' = AB$의 둘째 행은 $0$이므로 $B$의 둘째 행 $(b_1, b_2)$의 성분은 $C$의 원소이고, $B$가 가역이므로 둘 다 $0$은 아니다. 따라서 $(b_1, b_2)h = (0, 1)$인 $h \in GL_2(C)$가 있다. $Bh$의 첫째 행을 $(v, \eta)$라 하면 $v' = a \cdot 0 = 0$, $\eta' = a$이고, $v = \det(Bh)$이므로 $v \in C^{\times}$이다. $h$의 첫째 열을 $v$로 나누면 $Bh = F$가 된다. 피카르–베시오 확대의 (2)에 의해 $F$는 $E$를 생성하므로 $E = K(\eta)$이다.

$\sigma \in \operatorname{Aut}^{\delta}(E/K)$이면 $(\sigma(\eta) - \eta)' = a - a = 0$이므로 $c = \sigma(\eta) - \eta \in C$이고 $F^{-1}\sigma(F) = \begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix}$이다. 이런 $c$ 전체 $\Lambda$는 $(C, +)$의 부분군이다. $\Gamma_F$를 정하는 다항식에 $\begin{pmatrix} 1 & T \\ 0 & 1 \end{pmatrix}$을 대입하면 $\Lambda$는 $C[T]$의 다항식들의 공통 근의 집합이므로, $\Lambda$는 $C$이거나 유한집합이다. $c \in \Lambda$가 $0$이 아니면 표수가 $0$이므로 $c, 2c, 3c, \dots$가 모두 다르고 $\Lambda$는 무한집합이다. 따라서 $\Lambda = C$이거나 $\Lambda = \{0\}$이다.

(i) $u \in K$, $u' = a$이면 $\eta - u \in C$이므로 $\eta \in K$이고 $E = K$이다.

(ii) $\Lambda = \{0\}$이면 $\eta$가 고정되므로 $\eta \in K$이고 이것은 가정과 어긋난다. 따라서 $\Lambda = C$이다. $\eta$의 궤도 $\{\eta + c : c \in C\}$가 무한집합이므로 $\eta$는 초월적이다. $\begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & d \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & c + d \\ 0 & 1 \end{pmatrix}$이므로 $\Gamma_F$는 $(C, +)$와 동형이다.

(iii) $u \in \mathbb{C}(z)$이고 $u' = \dfrac{1}{z}$이라 하자. $u \ne 0$이므로 $u = z^kp/q$, $k \in \mathbb{Z}$, $p(0)q(0) \ne 0$으로 쓸 수 있고, $zu' = 1$에서
$$
z^k\bigl(k\,pq + z\,(p'q - pq')\bigr) = q^2
$$
이다. $k \ge 0$이면 $z = 0$에서 왼쪽은 $0$이고($k = 0$이면 괄호 안이 $z$로 나누어떨어진다) 오른쪽은 $q(0)^2 \ne 0$이다. $k < 0$이면 양변에 $z^{-k}$을 곱하고 $z = 0$을 넣으면 $k\,p(0)q(0) = 0$이다. 어느 경우나 모순이다.

**4.** $w^{-1}$의 미분은 $-iw^{-1}$이므로
$$
\begin{aligned}
s' &= \tfrac{i}{2}(w - w^{-1}) = -t, \\
t' &= \tfrac{1}{2}(w + w^{-1}) = s
\end{aligned}
$$
이다. $w = s + it$, $w^{-1} = s - it$이므로 $s^2 + t^2 = 1$이다. $F_1' = AF_1$, $F_2' = AF_2$이고 $\det F_1 = -2i$, $\det F_2 = 1$이다. $K(F_1) = K(w) = E$이고 $\operatorname{Const}(E) = \mathbb{C}$이므로 피카르–베시오 확대의 (1)과 (2)에 의해 $E$는 $Y' = AY$의 피카르–베시오 확대이고 두 행렬이 이것을 생성한다.

$\operatorname{Aut}^{\delta}(E/K)$는 방정식과 상관없이 $E$로 정해지고, (2)의 (i)에 의해 그 원소는 $c \in \mathbb{C}^{\times}$마다 하나씩 있는 $\sigma(w) = cw$인 것이다. $\sigma(w^{-1}) = c^{-1}w^{-1}$이므로 $\Gamma_{F_1}$은 진술과 같다. $p = \frac{1}{2}(c + c^{-1})$, $r = \frac{1}{2i}(c - c^{-1})$로 두면 $c = p + ir$, $c^{-1} = p - ir$이고
$$
\begin{aligned}
\sigma(s) + i\sigma(t) &= (p + ir)(s + it), \\
\sigma(s) - i\sigma(t) &= (p - ir)(s - it)
\end{aligned}
$$
이다. 두 식을 더하고 빼면 $\sigma(s) = ps - rt$, $\sigma(t) = rs + pt$이므로 $\sigma(F_2) = F_2\begin{pmatrix} p & r \\ -r & p \end{pmatrix}$이고, $p^2 + r^2 = cc^{-1} = 1$이다. 거꾸로 $p^2 + r^2 = 1$이면 $c = p + ir$은 $0$이 아니고 $c^{-1} = p - ir$이므로 모든 $(p, r)$이 나온다.

**5.** (2)의 (i)에 의해 $\Gamma_F = \mathbb{C}^{\times}$이다. 자리스키 닫힌 부분군은 $\mathbb{C}^{\times}$이거나 유한하고, 위수가 $m$인 유한한 부분군은 (1)의 증명에서처럼 $\{c : c^m = 1\} = \mu_m$이다. $\mu_m$은 유한집합이므로 닫혀 있다. $(y^m)' = my^m$이므로 $K(y^m)$은 중간 미분체이고, $\sigma_c$가 $K(y^m)$의 원소를 고정하는 것은 정확히 $c^m = 1$일 때이다. 곧 $K(y^m)$에 $\mu_m$이, $K$에 $\mathbb{C}^{\times}$가 대응한다. [[differential-galois-correspondence|미분 갈루아 대응]]의 (1)에 의해 이것이 전부이다.
:::

## 예시와 반례

:::example[거듭제곱 함수]
$y' = \dfrac{2}{3z}y$에서 $\alpha = \dfrac{2}{3}$이고 $m\alpha \in \mathbb{Z}$인 가장 작은 자연수는 $3$이므로 군은 $\mu_3$입니다. $y^3 = z^2$에 $0$이 아닌 상수를 곱한 것이 $K$에 있습니다. $\alpha = \sqrt{2}$이면 군은 $\mathbb{C}^{\times}$이고 $z^{\sqrt{2}}$에 해당하는 해는 $\mathbb{C}(z)$ 위에서 초월적입니다. $\alpha = 0$이나 $\alpha = 5$이면 $m = 1$이고 군은 자명합니다.
:::

:::example[복소평면의 함수로 보기]
[[picard-vessiot-extension-from-solutions|해로 만든 피카르–베시오 확대]]의 방법으로 $E$를 원판 위의 유리형 함수의 체 안에 만들면, (5)의 $y$로 [[derivative-of-complex-exponential|복소 지수함수]] $\exp(z)$를 잡을 수 있습니다. $\exp(z)^m = \exp(mz)$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)) $\mu_m$에 대응하는 체는 $\mathbb{C}(z)$에 $\exp(mz)$를 붙인 체입니다. (4)의 $w$로는 $\exp(iz)$를 잡을 수 있습니다.
:::

:::counterexample[대수적으로 닫혀 있지 않은 상수체]
$K = \mathbb{Q}(z)$, $z' = 1$이고 $E = K(y)$, $y^3 = z$이면 $y' = \dfrac{1}{3z}y$입니다. $E$의 상수체는 $\mathbb{Q}$이지만, $c \in \mathbb{Q}$이고 $c^3 = 1$인 것은 $1$뿐이므로 $K$를 고정하는 미분 자기동형은 항등함수뿐입니다. $E \ne K$인데 군이 자명합니다. $C$가 대수적으로 닫혔다는 가정이 없으면 군이 확대를 알아보지 못할 수 있습니다.
:::

## 확인 질문

:::check[군이 원소가 무한히 많으면서 전체가 아닌 닫힌 부분군인 일계 방정식이 있는가?]
없습니다. $C^{\times}$의 자리스키 닫힌 부분집합은 전체이거나 유한집합이므로 (1)의 두 경우뿐입니다.
:::

:::check[(4)의 군은 (2)의 (i)의 군과 어떤 관계인가?]
같은 확대 $E$의 미분 갈루아 군이므로 군으로서 동형입니다. 방정식과 기본해 행렬을 다르게 골라 $1 \times 1$ 행렬로도, $2 \times 2$ 행렬로도 나타낸 것입니다.
:::
