---
title: 리만 사상의 예
title_en: Examples of Riemann Maps
aliases: [리만 사상의 계산, 리만 사상의 미분계수, 자른 원판의 리만 사상, examples of Riemann maps, slit disk]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원판으로의 쌍정칙 함수를 하나 알면 모든 점에서의 리만 사상을 안다. 원판, 반평면, 띠, 부채꼴의 모든 점에서 미분계수를 셈하고, 반지름을 따라 자른 원판과 두 반직선을 뺀 평면의 리만 사상을 구한다. 영역의 대칭은 리만 사상의 대칭이 된다."
requires: [riemann-mapping-theorem, extremal-property-of-the-riemann-map, disk-automorphisms, biholomorphic-function, elementary-biholomorphic-maps, biholomorphic-maps-between-standard-regions, cayley-transform, injective-entire-functions, simply-connected-regions-examples, identity-theorem, cauchy-theorem-for-simply-connected-regions, principal-logarithm, right-half-plane, upper-half-plane, annulus, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, addition-law-of-complex-exponential, complex-exponential-function, cosine-and-sine, definition-of-pi, continuity-of-complex-operations, complex-plane-as-metric-space, complex-conjugate, complex-number, complex-field, modulus-of-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Figure 6.1 (p.156), Remark 6.3.2, Exercise 6.3.2 (p.158), Exercise 6.3.6 (p.159); 2.2.3절, Exercise 2.2.15, Exercise 2.2.17 (p.37)"
    checked: original
    note: "Exercise 6.3.2 는 띠, 제1사분면, 위쪽 반원판에서 점 하나씩을 정해 'the unique biholomorphic map (the Riemann map)' 을 식으로 구하라고 한다. 이 항목의 (3)은 띠와 부채꼴에서 점을 정하지 않고 미분계수를 셈한다. 예시 '정사각형의 대칭'에서 말하는 다각형의 식은 Remark 6.3.2 가 the Schwarz–Christoffel mapping 이라는 이름으로 언급하고 다루지 않는 것이다. 반례 '원환 영역'의 ann(0; 1, 2) 는 Exercise 6.3.6 에서 한 점을 뺀 원판과 견주는 영역이다. Exercise 2.2.15 는 띠 0 < Im z < π 에서 상반평면과 원판으로 가는 쌍정칙 함수를 찾는 문제이다. Exercise 2.2.17 은 z + 1/z 이 원점을 뺀 원판을 ℂ − [−2, 2] 로 쌍정칙으로 보낸다는 것이고, (5)의 함수 2z/(1 + z²) 은 z ≠ 0 에서 2/(z + 1/z) 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"점 $q$에서의 리만 사상"은 [[riemann-mapping-theorem|리만 사상 정리]]의 (1)의 것이다. 쌍정칙 함수와 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], $\varphi_a$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]], $\operatorname{Strip}(\alpha, \beta)$와 $\operatorname{Sect}(\alpha, \beta)$, 쾨베 함수 $\mathsf{k}$와 "$X$에서 $Y$로의 쌍정칙 함수를 준다"는 말은 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 것이다. $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], $\Omega$는 [[principal-logarithm|주 로그]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 열린 공 $B(c, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 복소 지수함수는 [[complex-exponential-function]], 코사인은 [[cosine-and-sine|코사인과 사인]], 원주율은 [[definition-of-pi|원주율]]의 것이다. 복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다.

$U$가 $\mathbb{D}$와 쌍정칙인 열린집합이라 하자. 리만 사상 정리의 (1)과 아래 증명의 첫머리에 의해 이것은 $U$가 $\mathbb{C}$ 전체도 공집합도 아닌 단일연결 영역이라는 것과 같은 말이다. $q \in U$일 때 $U$의 점 $q$에서의 리만 사상의 $q$에서의 미분계수를 $m_U(q)$로 쓴다. $m_U(q)$는 양의 실수이고, 기호 $m_U$는 이 항목 안에서만 쓴다.

다음이 성립한다. (1), (2)와 (6)에서 $U$는 $\mathbb{D}$와 쌍정칙인 열린집합이다.

1. (**아무 쌍정칙 함수에서**) $h : U \to \mathbb{D}$가 쌍정칙 함수이고 $q \in U$라 하자. $\lambda = |h'(q)|/h'(q)$로 두면 $U$의 점 $q$에서의 리만 사상은 $\lambda(\varphi_{h(q)} \circ h)$이고
   $$
   m_U(q) = \frac{|h'(q)|}{1 - |h(q)|^2}
   $$
   이다.
2. (**영역을 옮기면**) $G : U \to V$가 쌍정칙 함수이면 $V$도 $\mathbb{D}$와 쌍정칙이고, $q \in U$이면
   $$
   m_V(G(q)) = \frac{m_U(q)}{|G'(q)|}
   $$
   이다. 특히 $a \ne 0$과 $b$가 복소수이고 $V = \{az + b : z \in U\}$이면 $m_V(aq + b) = m_U(q)/|a|$이다.
3. (**모든 점에서의 미분계수**)
   - (i) $c$가 복소수, $R$이 양의 실수이고 $q \in B(c, R)$이면
     $$
     m_{B(c, R)}(q) = \frac{R}{R^2 - |q - c|^2}
     $$
     이다.
   - (ii) $q \in \mathfrak{H}$이면 $m_{\mathfrak{H}}(q) = \dfrac{1}{2\operatorname{Im} q}$이고, $q \in \mathbb{H}_0$이면 $m_{\mathbb{H}_0}(q) = \dfrac{1}{2\operatorname{Re} q}$이다.
   - (iii) $\alpha < \beta$가 실수이고 $\kappa = \pi/(\beta - \alpha)$, $c = (\alpha + \beta)/2$라 하자. $q \in \operatorname{Strip}(\alpha, \beta)$이면
     $$
     \begin{aligned}
     &m_{\operatorname{Strip}(\alpha, \beta)}(q) \\
     &\quad = \frac{\kappa}{2\cos\bigl(\kappa(\operatorname{Im} q - c)\bigr)}
     \end{aligned}
     $$
     이다.
   - (iv) (iii)에서 $\beta - \alpha \le 2\pi$라 하자. $r > 0$이고 $\alpha < \theta < \beta$이며 $q = r\exp(i\theta)$이면
     $$
     \begin{aligned}
     &m_{\operatorname{Sect}(\alpha, \beta)}(q) \\
     &\quad = \frac{\kappa}{2r\cos\bigl(\kappa(\theta - c)\bigr)}
     \end{aligned}
     $$
     이다. 특히 $-\pi < \theta < \pi$이면 $m_\Omega(q) = \dfrac{1}{4r\cos(\theta/2)}$이다.
4. (**반지름을 따라 자른 원판**) $0 < s < 1$인 실수 $s$에 대하여
   $$
   \begin{aligned}
   U_s = \mathbb{D} - \{\iota(t) &: t \in \mathbb{R}, \\
   &\ \ -1 < t \le -s\}
   \end{aligned}
   $$
   로 두고 $M = (1 + s)^2/(4s)$라 하자. $U_s$의 점 $0$에서의 리만 사상의 $z \in U_s$에서의 값은
   $$
   \mathsf{k}^{-1}\bigl(M\,\mathsf{k}(z)\bigr)
   $$
   이고, $m_{U_s}(0) = M$이다.
5. (**두 반직선을 뺀 평면**) $W = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ 1 \le |t|\}$로 두자. $z \in \mathbb{D}$에서의 값이 $2z/(1 + z^2)$인 함수는 $\mathbb{D}$에서 $W$로의 쌍정칙 함수이고, 그 역함수가 $W$의 점 $0$에서의 리만 사상이다. $m_W(0) = 1/2$이다.
6. (**대칭**) $q \in U$이고 $f$가 $U$의 점 $q$에서의 리만 사상이라 하자.
   - (i) $q = 0$이고, $|\lambda| = 1$인 복소수 $\lambda$에 대하여 $\{\lambda z : z \in U\} = U$이면, $U$의 모든 $z$에서 $f(\lambda z) = \lambda f(z)$이다.
   - (ii) $q$가 실수인 복소수이고 $\{\overline{z} : z \in U\} = U$이면, $U$의 모든 $z$에서 $f(\overline{z}) = \overline{f(z)}$이다. 따라서 $z \in U$가 실수인 복소수이면 $f(z)$도 그렇다.
:::

:::english
Let $U$ be an open set biholomorphic to $\mathbb{D}$; equivalently, $U$ is a simply connected region that is neither empty nor all of $\mathbb{C}$. For $q \in U$ we write $m_U(q)$ for the derivative at $q$ of the Riemann map of $U$ at the point $q$. It is a positive real number. The symbol $m_U$ is used only in this entry. In (1), (2) and (6), $U$ is an open set biholomorphic to $\mathbb{D}$.

1. (**From any biholomorphic function**) Let $h : U \to \mathbb{D}$ be biholomorphic and $q \in U$. With $\lambda = |h'(q)|/h'(q)$, the Riemann map of $U$ at $q$ is $\lambda(\varphi_{h(q)} \circ h)$, and $m_U(q) = |h'(q)|/(1 - |h(q)|^2)$.
2. (**Moving the region**) If $G : U \to V$ is biholomorphic, then $V$ is biholomorphic to $\mathbb{D}$ and $m_V(G(q)) = m_U(q)/|G'(q)|$ for $q \in U$. In particular, if $a \ne 0$ and $b$ are complex numbers and $V = \{az + b : z \in U\}$, then $m_V(aq + b) = m_U(q)/|a|$.
3. (**The derivative at every point**)
   - (i) $m_{B(c, R)}(q) = R/(R^2 - |q - c|^2)$ for $c \in \mathbb{C}$, $R > 0$ and $q \in B(c, R)$.
   - (ii) $m_{\mathfrak{H}}(q) = 1/(2\operatorname{Im} q)$ for $q \in \mathfrak{H}$, and $m_{\mathbb{H}_0}(q) = 1/(2\operatorname{Re} q)$ for $q \in \mathbb{H}_0$.
   - (iii) Let $\alpha < \beta$ be real, $\kappa = \pi/(\beta - \alpha)$ and $c = (\alpha + \beta)/2$. For $q \in \operatorname{Strip}(\alpha, \beta)$ we have $m_{\operatorname{Strip}(\alpha, \beta)}(q) = \kappa/(2\cos(\kappa(\operatorname{Im} q - c)))$.
   - (iv) In (iii) suppose $\beta - \alpha \le 2\pi$. If $r > 0$, $\alpha < \theta < \beta$ and $q = r\exp(i\theta)$, then $m_{\operatorname{Sect}(\alpha, \beta)}(q) = \kappa/(2r\cos(\kappa(\theta - c)))$. In particular $m_\Omega(q) = 1/(4r\cos(\theta/2))$ for $-\pi < \theta < \pi$.
4. (**A disk slit along a radius**) For real $s$ with $0 < s < 1$ put $U_s = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ -1 < t \le -s\}$ and $M = (1 + s)^2/(4s)$. The value at $z \in U_s$ of the Riemann map of $U_s$ at $0$ is $\mathsf{k}^{-1}(M\,\mathsf{k}(z))$, and $m_{U_s}(0) = M$.
5. (**The plane without two rays**) Put $W = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ 1 \le |t|\}$. The function with value $2z/(1 + z^2)$ at $z \in \mathbb{D}$ is a biholomorphic function from $\mathbb{D}$ to $W$, and its inverse is the Riemann map of $W$ at $0$. We have $m_W(0) = 1/2$.
6. (**Symmetry**) Let $q \in U$ and let $f$ be the Riemann map of $U$ at $q$.
   - (i) If $q = 0$ and $\{\lambda z : z \in U\} = U$ for a complex number $\lambda$ with $|\lambda| = 1$, then $f(\lambda z) = \lambda f(z)$ for all $z \in U$.
   - (ii) If $q$ is real and $\{\overline{z} : z \in U\} = U$, then $f(\overline{z}) = \overline{f(z)}$ for all $z \in U$. Hence $f(z)$ is real whenever $z \in U$ is real.
:::

## 직관

리만 사상 정리는 함수가 있다는 것만 말하고 식을 주지 않습니다. 하지만 원판으로 가는 쌍정칙 함수를 하나라도 알면 나머지는 원판의 자기동형으로 고치는 일뿐입니다. (1)이 그 일입니다. $q$가 간 곳을 $\varphi_{h(q)}$로 $0$에 옮기고, 미분계수가 양수가 되도록 원판을 돌립니다.

$m_U(q)$는 $q$에서 본 영역의 크기를 재는 수입니다. 리만 사상은 $U$를 반지름 $1$인 원판에 맞추므로, 영역이 $q$ 둘레로 넓게 열려 있으면 많이 줄여야 해서 $m_U(q)$가 작고, $q$가 가장자리에 바짝 붙어 있으면 $m_U(q)$가 큽니다. (3)의 식에서 직접 볼 수 있습니다. 상반평면에서는 가장자리까지의 거리가 $\operatorname{Im} q$이고 $m$은 그 거리에 반비례합니다. 띠에서는 가운데에서 가장 작고 양쪽 가장자리로 갈수록 한없이 커집니다.

(4)는 원판에 칼집을 낸 영역입니다. 쾨베 함수가 원판을 반직선 하나를 뺀 평면으로 펴 주는데, 칼집은 그 반직선을 조금 더 길게 만들 뿐입니다. 끝점이 음의 실수이고 왼쪽으로 뻗는 반직선을 뺀 평면들은 늘이거나 줄이면 서로 같아지므로 $M$배를 해서 처음 모양으로 돌리고 다시 원판으로 접습니다.

(6)은 유일성이 주는 선물입니다. 영역을 자신에게 옮기는 회전이나 뒤집기로 리만 사상을 고쳐 만들면 같은 조건을 만족하는 함수가 또 나오는데, 그런 함수는 하나뿐이니 처음 것과 같아야 합니다.

## 증명

:::idea
모두 리만 사상의 유일성에서 나온다. $q$를 $0$으로 보내고 $q$에서의 미분계수가 양의 실수인 쌍정칙 함수를 하나 만들면 그것이 리만 사상이다.
:::

:::hint
띠는 일차함수와 지수함수로 $\mathbb{H}_0$으로 옮기고, 부채꼴은 띠에서 지수함수로 옮긴다. (2)를 거듭 쓰라.
:::

:::hint
(4)에서 $w = \mathsf{k}(z)$이면 $1 + 4w = \bigl((1 + z)/(1 - z)\bigr)^2$이다. $w$가 $-1/4$보다 큰 실수일 때 $z$를 셈하라.
:::

:::proof
$U$가 $\mathbb{D}$와 쌍정칙인 열린집합이라 하자. [[biholomorphic-function|쌍정칙 함수]]의 (3)에 의해 $U$는 단일연결 영역이고 공집합이 아니며, [[injective-entire-functions|단사인 정함수]]의 (5)에 의해 $U \ne \mathbb{C}$이다. 거꾸로 $\mathbb{C}$ 전체도 공집합도 아닌 단일연결 영역이 $\mathbb{D}$와 쌍정칙이라는 것은 리만 사상 정리의 (1)이다. 아래에서 "유일성"은 그 (1)의 유일성이다.

**(1)** $a = h(q)$로 두자. 쌍정칙 함수의 (1)에 의해 $h'(q) \ne 0$이므로 $\lambda$가 정해지고 $|\lambda| = 1$이다. $f = \lambda(\varphi_a \circ h)$는 쌍정칙 함수의 합성이므로 $U$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $f(q) = \lambda\varphi_a(a) = 0$이다. 단위 원판의 쌍정칙 자기동형의 (1)에 의해 $\varphi_a'(a) = 1/(1 - |a|^2)$이므로
$$
f'(q) = \frac{\lambda h'(q)}{1 - |a|^2} = \frac{|h'(q)|}{1 - |a|^2}
$$
이고 이것은 양의 실수이다. 유일성에 의해 $f$가 $q$에서의 리만 사상이다.

**(2)** $f$를 $U$의 점 $q$에서의 리만 사상이라 하자. $h = f \circ G^{-1} : V \to \mathbb{D}$는 쌍정칙 함수이고 $h(G(q)) = 0$이며 $h'(G(q)) = m_U(q)/G'(q)$이다. (1)을 $V$, $h$, $G(q)$에 쓰면 구하는 식이다. 마지막 문장은 $G(z) = az + b$로 두면 되고, 이것이 $U$에서 $V$로의 쌍정칙 함수를 준다는 것은 기본 함수가 주는 쌍정칙 함수의 (1)이다.

**(3)** (i) $B(c, R)$에서 $\mathbb{D}$로의 쌍정칙 함수 $h(z) = (z - c)/R$에 (1)을 쓰면
$$
\begin{aligned}
m_{B(c, R)}(q) &= \frac{1/R}{1 - |q - c|^2/R^2} \\
&= \frac{R}{R^2 - |q - c|^2}
\end{aligned}
$$
이다.

(ii) [[cayley-transform|케일리 변환]]의 (1)에 의해 $\operatorname{Cay}_q$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수를 주고, $q$를 $0$으로 보내며, $q$에서의 미분계수의 절댓값이 $1/(2\operatorname{Im} q)$이다. (1)에 의해 첫 식이 성립한다. $iz$는 $\mathbb{H}_0$에서 $\mathfrak{H}$로의 쌍정칙 함수를 주고 $\operatorname{Im}(iq) = \operatorname{Re} q$이므로, (2)에 의해 $m_{\mathbb{H}_0}(q) = m_{\mathfrak{H}}(iq) = 1/(2\operatorname{Re} q)$이다.

(iii) $\kappa(z - ci)$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Strip}(-\pi/2, \pi/2)$로의 쌍정칙 함수를 주고, 기본 함수가 주는 쌍정칙 함수의 (2)에 의해 $\exp$는 $\operatorname{Strip}(-\pi/2, \pi/2)$에서 $\operatorname{Sect}(-\pi/2, \pi/2) = \mathbb{H}_0$으로의 쌍정칙 함수를 준다. 따라서 $G(z) = \exp(\kappa(z - ci))$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고, [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $G'(q) = \kappa G(q)$이다. $q = x + yi$($x$, $y$는 실수)로 쓰면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)과 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해
$$
\begin{aligned}
|G(q)| &= \exp(\kappa x), \\
\operatorname{Re} G(q) &= \exp(\kappa x)\cos(\kappa(y - c))
\end{aligned}
$$
이다. (2)와 (ii)에 의해
$$
\begin{aligned}
&m_{\operatorname{Strip}(\alpha, \beta)}(q) \\
&\quad = |G'(q)| \cdot m_{\mathbb{H}_0}(G(q)) \\
&\quad = \frac{\kappa\exp(\kappa x)}{2\exp(\kappa x)\cos(\kappa(y - c))}
\end{aligned}
$$
이고 $\exp(\kappa x)$를 약분하면 된다.

(iv) $q_0 = \ln r + i\theta$는 $\operatorname{Strip}(\alpha, \beta)$의 점이고 $\exp(q_0) = q$이다. $\exp$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수를 주고(기본 함수가 주는 쌍정칙 함수의 (2)) $q_0$에서의 미분계수의 절댓값은 $|q| = r$이다. (2)에 의해 $m_{\operatorname{Sect}(\alpha, \beta)}(q) = m_{\operatorname{Strip}(\alpha, \beta)}(q_0)/r$이고 (iii)에 의해 구하는 식이다. $\Omega = \operatorname{Sect}(-\pi, \pi)$이고 이때 $\kappa = 1/2$, $c = 0$이다.

**(4)** $L = \{\iota(t) : t \in \mathbb{R},\ t \le -1/4\}$로 두자. 기본 함수가 주는 쌍정칙 함수의 (5)의 (iii)에 의해 $\mathsf{k} : \mathbb{D} \to \mathbb{C} - L$은 쌍정칙 함수이다. 먼저
$$
\begin{aligned}
&\mathsf{k}(U_s) \\
&\quad = \mathbb{C} - \{\iota(t) : t \in \mathbb{R}, \\
&\qquad\qquad\quad t \le -1/(4M)\}
\end{aligned}
$$
임을 보인다. $0 < 4s < (1 + s)^2$이므로 $M > 1$이고 $-1/4 < -1/(4M)$이다. $t$가 $-1/4 < t$인 실수라 하고 $v = \sqrt{1 + 4t} > 0$으로 두자. $x = (v - 1)/(v + 1)$은 $-1 < x < 1$인 실수이고 $(1 + x)/(1 - x) = v$이므로, 같은 (5)의 (ii)에 의해 $\mathsf{k}(\iota(x)) = \iota((v^2 - 1)/4) = \iota(t)$이다. $\mathsf{k}$는 단사이므로 $\iota(t)$로 가는 $\mathbb{D}$의 점은 $\iota(x)$ 하나이다. $x = 1 - 2/(v + 1)$은 $v$가 커지면 커지고 $v = (1 - s)/(1 + s)$일 때 $-s$이므로, $x \le -s$인 것은 정확히 $v \le (1 - s)/(1 + s)$일 때, 곧
$$
\begin{aligned}
1 + 4t &\le \Bigl(\frac{1 - s}{1 + s}\Bigr)^2 \\
&= 1 - \frac{4s}{(1 + s)^2} = 1 - \frac{1}{M}
\end{aligned}
$$
일 때이고, 이것은 $t \le -1/(4M)$이라는 것과 같다. 그러므로 $\mathbb{D} - U_s$의 점의 $\mathsf{k}$에 의한 상은 정확히 $-1/4 < t \le -1/(4M)$인 실수 $t$의 $\iota(t)$이다. $\mathsf{k}(\mathbb{D}) = \mathbb{C} - L$에서 이것을 빼면 위의 식이다.

$w$에서의 값이 $Mw$인 함수는 $\mathsf{k}(U_s)$에서 $\mathbb{C} - L$로의 전단사를 준다. 따라서 $f(z) = \mathsf{k}^{-1}(M\,\mathsf{k}(z))$는 $U_s$에서 $\mathbb{D}$로의 전단사이고, 정칙함수의 합성이므로 쌍정칙 함수이다($\mathbb{D} - U_s$는 닫힌집합 $\{\iota(t) : t \in \mathbb{R},\ t \le -s\}$와 $\mathbb{D}$의 교집합이므로 $U_s$는 열린집합이다). $\mathsf{k}(0) = 0$이고 $\mathsf{k}'(0) = 1$이므로 $f(0) = 0$이고 연쇄법칙에 의해 $f'(0) = M > 0$이다. 유일성에 의해 $f$가 $0$에서의 리만 사상이다.

**(5)** $z \in \mathbb{D}$이면 $|z^2| < 1$이므로 $1 + z^2 \ne 0$이고, 값이 $F(z) = 2z/(1 + z^2)$인 함수 $F : \mathbb{D} \to \mathbb{C}$는 정칙함수이다. 기본 함수가 주는 쌍정칙 함수의 (4)의 $q$와 $J_0$을 여기서는 $\varrho(z) = z + 1/z$와 $J_0 = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$로 쓰자. 그 (4)의 (ii)에 의해 $\varrho$는 $\mathbb{D} - \{0\}$에서 $\mathbb{C} - J_0$으로의 전단사를 준다. $0 \in J_0$이므로 $z \in \mathbb{D} - \{0\}$이면 $\varrho(z) \ne 0$이고 $F(z) = 2/\varrho(z)$이다. $u \ne 0$에 $2/u$를 대응시키는 함수는 $\mathbb{C} - \{0\}$에서 자신으로의 전단사이고, $0$이 아닌 $u$에 대하여 $u \in J_0$인 것은 정확히 $2/u$가 $1 \le |t|$인 실수 $t$의 $\iota(t)$일 때이다. 따라서 이 함수는 $\mathbb{C} - J_0$을 $W - \{0\}$으로 보내는 전단사를 준다. 그러므로 $F$는 $\mathbb{D} - \{0\}$에서 $W - \{0\}$으로의 전단사를 주고, $F(0) = 0$이므로 $F : \mathbb{D} \to W$는 전단사이다. 쌍정칙 함수의 (4)에 의해 $W = F(\mathbb{D})$는 열린집합이고 $F : \mathbb{D} \to W$는 쌍정칙 함수이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)에 의해 $F'(0) = 2$이므로 $F^{-1}$는 $0$을 $0$으로 보내고 $0$에서의 미분계수가 $1/2 > 0$이다. 유일성에 의해 $F^{-1}$가 리만 사상이다.

**(6)** (i) $z \in U$에서의 값이 $g(z) = \lambda^{-1} f(\lambda z)$인 함수를 생각하자. $\lambda z$는 $U$에서 $U$로의 쌍정칙 함수를, $\lambda^{-1} w$는 $\mathbb{D}$에서 $\mathbb{D}$로의 쌍정칙 함수를 주므로 $g : U \to \mathbb{D}$는 쌍정칙 함수이다. $g(0) = 0$이고 $g'(0) = \lambda^{-1} f'(0) \lambda = f'(0) > 0$이므로 유일성에 의해 $g = f$이다.

(ii) $z \in U$에서의 값이 $g(z) = \overline{f(\overline{z})}$인 함수를 생각하자. 켤레를 취하는 함수는 $U$에서 $U$로의, $\mathbb{D}$에서 $\mathbb{D}$로의 전단사를 주므로 $g : U \to \mathbb{D}$는 전단사이다. $g$가 정칙함수임을 보이자. $z_0 \in U$라 하자. [[complex-derivative|복소 미분]]의 (2)의 (ii)에 의해, $\overline{z_0}$에서 연속이고 $\varphi(\overline{z_0}) = f'(\overline{z_0})$이며 $U$의 모든 $w$에서 $f(w) - f(\overline{z_0}) = \varphi(w)(w - \overline{z_0})$인 함수 $\varphi : U \to \mathbb{C}$가 있다. $w = \overline{z}$로 두고 양쪽의 켤레를 취하면 [[complex-conjugate|켤레복소수]]의 (1), (2)에 의해 $U$의 모든 $z$에서
$$
g(z) - g(z_0) = \overline{\varphi(\overline{z})}\,(z - z_0)
$$
이다. 켤레를 취하는 함수는 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)) $z$에서의 값이 $\overline{\varphi(\overline{z})}$인 함수는 $z_0$에서 연속이다. 따라서 복소 미분의 (2)의 (i)에 의해 $g$는 $z_0$에서 미분가능하고 $g'(z_0) = \overline{f'(\overline{z_0})}$이다. $z_0$은 $U$의 아무 점이었으므로 $g$는 쌍정칙 함수이다. $\overline{q} = q$이므로 $g(q) = \overline{0} = 0$이고 $g'(q) = \overline{f'(q)} = f'(q) > 0$이다. 유일성에 의해 $g = f$이고, 양쪽의 켤레를 취하면 $f(\overline{z}) = \overline{f(z)}$이다. $z$가 실수인 복소수이면 $\overline{z} = z$이므로 $\overline{f(z)} = f(z)$이다.
:::

## 예시와 반례

:::example[띠의 가운데와 가장자리]
$\operatorname{Strip}(-1, 1)$에서는 $\kappa = \pi/2$, $c = 0$이므로 $m(q) = \pi/\bigl(4\cos(\tfrac{\pi}{2}\operatorname{Im} q)\bigr)$입니다. 실수인 점에서는 어디서나 $\pi/4 \approx 0.785$이고, $\operatorname{Im} q = 1/2$이면 $\pi\sqrt{2}/4 \approx 1.111$, $\operatorname{Im} q = 0.9$이면 약 $5.02$입니다. 실수부는 식에 나타나지 않습니다. 띠를 실수만큼 옮겨도 띠가 그대로이기 때문입니다.
:::

:::example[같은 식을 세 영역에서 맞추어 보기]
[[biholomorphic-maps-between-standard-regions|기본 영역 사이의 쌍정칙 함수]]의 (2)와 (4)는 점 하나씩에서 미분계수를 셈했습니다. (3)의 식으로 같은 값을 얻습니다. 제1사분면 $\operatorname{Sect}(0, \pi/2)$에서는 $\kappa = 2$, $c = \pi/4$이므로 $q = (1 + i)/\sqrt{2}$에서 $m = 2/(2 \cdot 1 \cdot \cos 0) = 1$입니다. $\Omega$에서는 $q = 1$에서 $m = 1/4$입니다. $\mathfrak{H} = \operatorname{Sect}(0, \pi)$로 보면 $\kappa = 1$, $c = \pi/2$이고 $\cos(\theta - \pi/2) = \sin\theta$이므로 $m = 1/(2r\sin\theta) = 1/(2\operatorname{Im} q)$이 되어 (ii)와 맞습니다.
:::

:::example[칼집이 짧아질 때와 길어질 때]
(4)에서 $s = 1/2$이면 $M = (9/4)/2 = 9/8$이고, $s = 1/4$이면 $25/16$, $s = 1/100$이면 $M = 1.01^2/0.04 = 25.5025$입니다. $s$가 $1$에 가까우면 칼집이 짧고 $M$은 $1$에 가깝습니다. $s$가 $0$에 가까우면 칼집의 끝이 중심에 바짝 다가오고 $M$은 한없이 커집니다. $s < s'$이면 $U_s \subseteq U_{s'}$이므로 $M$이 $s$에 따라 작아지는 것은 [[extremal-property-of-the-riemann-map|리만 사상의 극값 성질]]의 (5)와 맞습니다.
:::

:::example[정사각형의 대칭]
$Q = \{z \in \mathbb{C} : |\operatorname{Re} z| < 1,\ |\operatorname{Im} z| < 1\}$은 볼록하므로 단일연결 영역입니다. $iz$는 $Q$를 $Q$로 보내고 켤레도 그러합니다. $0$에서의 리만 사상 $f$의 식을 몰라도 (6)에 의해 $f(iz) = if(z)$이고 $f(\overline{z}) = \overline{f(z)}$입니다. 그래서 $f$는 실수인 점을 실수로, 순허수를 순허수로 보냅니다. 다각형에는 슈바르츠–크리스토펠 사상이라는 식이 있지만 이 강의는 다루지 않습니다.
:::

:::counterexample[원환 영역]
$\{z \in \mathbb{C} : 1 < |z| < 2\}$에는 리만 사상이 없습니다. 이 [[annulus|원환 영역]]은 단일연결 영역이 아니어서([[simply-connected-regions-examples|단일연결 영역의 예]]의 (4)의 (i)) $\mathbb{D}$와 쌍정칙이 아니기 때문입니다. (6)과 견주면, 이 영역이 모든 회전에 대해 대칭이라는 것은 도움이 되지 않습니다.
:::

## 확인 질문

:::check[$B(0, 2)$의 점 $1$에서의 리만 사상을 구하십시오.]
$h(z) = z/2$는 $B(0, 2)$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $h(1) = 1/2$, $h'(1) = 1/2 > 0$입니다. (1)에 의해 리만 사상은 $\varphi_{1/2}(z/2) = \dfrac{z/2 - 1/2}{1 - z/4} = \dfrac{2(z - 1)}{4 - z}$입니다. $1$에서의 미분계수는 $(1/2)/(3/4) = 2/3$이고 (3)의 (i)의 $2/(4 - 1)$과 같습니다.
:::

:::check[$U = \{\lambda z : z \in U\}$가 $|\lambda| = 1$인 모든 $\lambda$에서 성립하고 $0 \in U$이면 $0$에서의 리만 사상은 무엇입니까?]
$f(z) = f'(0)z$입니다. (6)의 (i)을 모든 $\lambda$에 쓰면 $f(\lambda z) = \lambda f(z)$입니다. $z_0 \in U$를 $0$이 아닌 점이라 하고 $b = f(z_0)/z_0$으로 두면, $|z| = |z_0|$인 모든 $z$는 $\lambda z_0$ 꼴이므로 $f(z) = \lambda f(z_0) = bz$입니다. 두 정칙함수 $f(z)$와 $bz$가 원 하나에서 같으므로 [[identity-theorem|일치 정리]]의 (2)에 의해 $U$ 전체에서 같고, $b = f'(0)$입니다. 따라서 $U = B(0, 1/f'(0))$입니다. 회전에 대해 대칭이고 $0$을 원소로 갖는 $\mathbb{D}$와 쌍정칙인 열린집합은 원판뿐입니다.
:::
