---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm and the winding number, Exercise 4.1.1 (p.94) — 문제 '반직선을 피하는 닫힌 연속 경로'와 같은 발상(출처는 a ≠ 0 일 때 원점에서 a 쪽으로 난 반직선 R_a 를 뺀 ℂ ∖ R_a 위에 로그의 가지가 있음을 보이게 한다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Corollary 3.5 와 증명 (cc.tex:1100–1109, p. 9) — 문제 '$z^k$ 이 유도하는 준동형'과 비슷한 발상(출처는 원 S¹ 위의 z ↦ zⁿ 이 기본군에 n제곱 준동형을 유도함을 보인다)"
added: 2026-12-08
---

:::exercise[$\tfrac{1}{3}(2 + \eta_1)\eta_{-3}$의 감는 수]
$t \in [0, 1]$에서의 값이
$$
\gamma(t) = \frac{2 + \eta_1(t)}{3}\, \eta_{-3}(t)
$$
인 함수 $\gamma : [0, 1] \to \mathbb{C}$를 생각한다.

1. $\gamma$는 $\gamma(0) = \gamma(1) = 1$인 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않음을 보여라.
2. $W(\gamma, 0)$을 구하여라.
3. $\mathbb{C} - \{0\}$에서 $\gamma$와 경로 호모토픽인 $\eta_n$은 어느 것인가? 그런 $n$이 하나뿐임도 보여라.
:::

:::solution
"성질의 ($n$)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호이고, "원의 기본군의 ($n$)"은 [[fundamental-group-of-circle|원의 기본군]]의 번호이다.

$\delta = \tfrac{1}{3}\eta_1 + \tfrac{2}{3}$로 두면, 성질에서처럼 값마다 정한 함수로서 $\gamma = \delta\, \eta_{-3}$이다. 원의 기본군의 (1)에 의해 $\eta_1$과 $\eta_{-3}$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 본다.

**1, 2.** *$\delta$.* 모든 $t$에서 $|\eta_1(t)| = 1 < 2 = |-2|$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2), (5)). 성질의 (8)에 의해 $-2$는 $\eta_1$의 상에 들지 않고 $W(\eta_1, -2) = 0$이다. 성질의 (1)을 $c = \tfrac{1}{3}$, $b = \tfrac{2}{3}$, $a = -2$로 쓰면 $ca + b = 0$이므로, $\delta$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 $\delta$의 상에 들지 않으며
$$
W(\delta, 0) = W(\eta_1, -2) = 0
$$
이다.

*$\eta_{-3}$.* 값이 모두 $\mathbb{T}$에 들므로 $0$은 그 상에 들지 않고, 성질의 (5)의 (ii)에 의해 $W(\eta_{-3}, 0) = -3$이다.

*곱.* 성질의 (4)에 의해 $\gamma = \delta\,\eta_{-3}$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으며
$$
\begin{aligned}
W(\gamma, 0) &= W(\delta, 0) + W(\eta_{-3}, 0) \\
&= -3
\end{aligned}
$$
이다. 또 $\eta_1(0) = \eta_{-3}(0) = 1$이므로 $\gamma(0) = \tfrac{2 + 1}{3} \cdot 1 = 1$이고, 따라서 $\gamma(1) = \gamma(0) = 1$이다.

**3.** 1에 의해 $\gamma$의 값은 모두 $\mathbb{C} - \{0\}$에 들므로 $\gamma$는 $1$에서의 $\mathbb{C} - \{0\}$의 닫힌 연속 경로이다([[continuous-path|연속 경로]]의 (5)). [[punctured-plane-not-simply-connected|원점을 뺀 평면의 기본군]]의 (1)에 의해 $\gamma$는 $n = W(\gamma, 0) = -3$에 대한 $\eta_{-3}$과 $\mathbb{C} - \{0\}$에서 경로 호모토픽이다. 또 같은 (1)에 의해 $\gamma$와 $\eta_n$이 경로 호모토픽인 것은 정확히 $W(\gamma, 0) = W(\eta_n, 0)$일 때이고, 성질의 (5)의 (ii)에 의해 $W(\eta_n, 0) = n$이므로 그런 $n$은 $-3$ 하나뿐이다.

(수치 확인: $t$를 $20$만 등분해 $\gamma(t)/|\gamma(t)|$의 편각의 차를 더하면 $-3.0000$이고, $|\gamma(t)|$의 최솟값은 $t = \tfrac{1}{2}$에서의 $\tfrac{1}{3}$이다.)
:::

:::exercise[켤레를 취한 닫힌 연속 경로]
$\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$가 그 상에 들지 않는 복소수라 하자. $t \in [0, 1]$에서의 값이 $\overline{\gamma(t)}$인 함수를 $\overline{\gamma}$로 쓴다. $\overline{\gamma}$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $\overline{a}$는 그 상에 들지 않으며
$$
W(\overline{\gamma}, \overline{a}) = -W(\gamma, a)
$$
임을 보여라.
:::

:::solution
"감는 수의 ($n$)"은 [[winding-number|감는 수]]의 번호이고, "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]]의 번호이다.

*연속 경로이다.* [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)을 $Z = [0, 1]$, $f = \gamma$로 쓰면 $\overline{\gamma}$는 연속이다. $\overline{\gamma}(0) = \overline{\gamma(0)} = \overline{\gamma(1)} = \overline{\gamma}(1)$이다.

*$\overline{a}$는 상에 들지 않는다.* $\overline{\gamma(t)} = \overline{a}$인 $t$가 있으면 켤레의 (1)의 $\overline{\overline{z}} = z$에 의해 $\gamma(t) = \overline{\overline{\gamma(t)}} = \overline{\overline{a}} = a$이므로 $a$가 $\gamma$의 상에 든다. 이것은 가정과 어긋난다.

*연속 편각.* 감는 수의 (2)의 (ii)에 의해 연속함수 $\theta : [0, 1] \to \mathbb{R}$로서 모든 $t$에서
$$
\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))
$$
인 것이 있다. 양변의 켤레를 취한다. 켤레의 (2)에 의해 왼쪽은 $\overline{\gamma(t)} - \overline{a}$이고 오른쪽은 $\overline{\iota(|\gamma(t) - a|)}\;\overline{\exp(i\theta(t))}$이다. 켤레의 (4)에 의해 $\overline{\iota(|\gamma(t) - a|)} = \iota(|\gamma(t) - a|)$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\overline{\exp(i\theta(t))} = \exp(-i\theta(t))$이다. 또 켤레의 (2)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해
$$
|\overline{\gamma(t)} - \overline{a}| = |\overline{\gamma(t) - a}| = |\gamma(t) - a|
$$
이다. 따라서 모든 $t$에서
$$
\overline{\gamma(t)} - \overline{a} = |\overline{\gamma(t)} - \overline{a}| \exp\bigl(i(-\theta(t))\bigr)
$$
이다. 함수 $-\theta$는 상수함수 $-1$과 $\theta$의 곱이므로 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이다. 감는 수의 (2)의 (i)을 $\overline{\gamma}$, $\overline{a}$와 연속함수 $-\theta$에 쓰면
$$
\begin{aligned}
W(\overline{\gamma}, \overline{a}) &= \frac{-\theta(1) + \theta(0)}{2\pi} \\
&= -\frac{\theta(1) - \theta(0)}{2\pi}
\end{aligned}
$$
이고, 같은 (2)의 (i)을 $\gamma$, $a$와 $\theta$에 쓰면 오른쪽은 $-W(\gamma, a)$이다.

(수치 확인: $\gamma = 1 + 2\eta_3 + 0.7\eta_{-1}$, $a = 0.3 + 0.2i$에서 들어올림으로 잰 두 감는 수는 $3$과 $-3$이었다.)
:::

:::exercise[시작점을 반 바퀴 옮긴 닫힌 연속 경로]
$\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$가 그 상에 들지 않는 복소수라 하자. 함수 $\delta : [0, 1] \to \mathbb{C}$를
$$
\delta(t) =
\begin{cases}
\gamma(t + \tfrac{1}{2}) & (0 \le t \le \tfrac{1}{2}), \\
\gamma(t - \tfrac{1}{2}) & (\tfrac{1}{2} \le t \le 1)
\end{cases}
$$
로 정한다.

1. $\delta$가 잘 정의된 연속 경로이고, $\delta(0) = \delta(1) = \gamma(\tfrac{1}{2})$이며, 상이 $\gamma$의 상과 같음을 보여라.
2. $W(\delta, a) = W(\gamma, a)$임을 보여라.
:::

:::solution
"감는 수의 ($n$)"은 [[winding-number|감는 수]]의 번호이다.

**1.** $t = \tfrac{1}{2}$에서 두 식은 $\gamma(1)$과 $\gamma(0)$이고 가정에 의해 같으므로 $\delta$는 함수이다. $A = [0, \tfrac{1}{2}]$와 $B = [\tfrac{1}{2}, 1]$은 $[0, 1]$의 닫힌집합이다($[0, 1] - A = [0, 1] \cap (\tfrac{1}{2}, 2)$이고 $[0, 1] - B = [0, 1] \cap (-1, \tfrac{1}{2})$는 $[0, 1]$의 열린집합이다). $A$에서 $t$를 $t + \tfrac{1}{2} \in [0, 1]$로 보내는 함수와 $B$에서 $t$를 $t - \tfrac{1}{2} \in [0, 1]$로 보내는 함수는 연속이므로, $\delta|_A$와 $\delta|_B$는 연속함수와 $\gamma$의 합성으로서 연속이다([[composition-of-continuous-maps|연속함수의 합성]]의 (1)). [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $\delta$는 연속이다. $\delta(0) = \gamma(\tfrac{1}{2}) = \delta(1)$이다. $t$가 $A$를 지나면 $t + \tfrac{1}{2}$은 $B$ 전체를 지나고, $t$가 $B$를 지나면 $t - \tfrac{1}{2}$은 $A$ 전체를 지나므로 $\delta([0, 1]) = \gamma(B) \cup \gamma(A) = \gamma([0, 1])$이다. 따라서 $a$는 $\delta$의 상에도 들지 않고 $W(\delta, a)$가 정해진다.

**2.** 감는 수의 (2)의 (ii)에 의해 연속함수 $\theta : [0, 1] \to \mathbb{R}$로서 모든 $t$에서 $\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))$인 것이 있고, (2)의 (i)에 의해 $k = W(\gamma, a)$에 대하여 $\theta(1) - \theta(0) = 2\pi k$이다. 감는 수의 정의에 의해 $k$는 정수이다. 함수 $\theta' : [0, 1] \to \mathbb{R}$를 $0 \le t \le \tfrac{1}{2}$이면 $\theta'(t) = \theta(t + \tfrac{1}{2})$, $\tfrac{1}{2} \le t \le 1$이면 $\theta'(t) = \theta(t - \tfrac{1}{2}) + 2\pi k$로 정한다. $t = \tfrac{1}{2}$에서 두 식은 $\theta(1)$과 $\theta(0) + 2\pi k = \theta(1)$로 같으므로 $\theta'$은 함수이고, 위 1에서와 같이 붙이기 보조정리의 (3)에 의해 연속이다.

$t \in A$이면 $\delta(t) - a = |\delta(t) - a| \exp(i\theta'(t))$는 $\gamma$에 대한 식을 $t + \tfrac{1}{2}$에서 쓴 것이다. $t \in B$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp\bigl(i(\theta(t - \tfrac{1}{2}) + 2\pi k)\bigr) = \exp\bigl(i\theta(t - \tfrac{1}{2})\bigr)$이므로 같은 식은 $\gamma$에 대한 식을 $t - \tfrac{1}{2}$에서 쓴 것이다. 따라서 $\theta'$은 $\delta$와 $a$에 대한 감는 수의 (2)의 (i)의 조건을 만족하고
$$
\begin{aligned}
W(\delta, a) &= \frac{\theta'(1) - \theta'(0)}{2\pi} \\
&= \frac{\theta(\tfrac{1}{2}) + 2\pi k - \theta(\tfrac{1}{2})}{2\pi} = k
\end{aligned}
$$
이다.

$\delta$는 $\gamma$를 $[0, 1]$에서 $[0, 1]$로 가는 함수와 합성한 꼴 $\gamma \circ \varphi$로 쓸 수 없다($\varphi(0)$이 $0$이나 $1$이어야 하는데 $\delta(0) = \gamma(\tfrac{1}{2})$이다). 그래서 [[properties-of-winding-number|감는 수의 성질]]의 (9)를 바로 쓰지 않고 연속 편각을 옮겨 붙였다.

(수치 확인: $\gamma = (1.5 + \eta_1)\eta_2 + 0.1$, $a = 0$에서 들어올림으로 잰 $W(\gamma, 0)$과 $W(\delta, 0)$은 둘 다 $2$였다.)
:::

:::exercise[반직선을 피하는 닫힌 연속 경로]
$a$, $c$가 복소수이고 $c \ne 0$이며
$$
R = \{a + \lambda c : \lambda \in \mathbb{R},\ 0 \le \lambda\}
$$
라 하자($\lambda c$는 $\iota(\lambda) c$이다). $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 그 상이 $R$과 만나지 않으면, $a$는 $\gamma$의 상에 들지 않고 $W(\gamma, a) = 0$임을 보여라. 따라서 $W(\gamma, a) \ne 0$이면 $a$에서 나가는 이런 반직선은 모두 $\gamma$의 상과 만난다.
:::

:::solution
$\lambda = 0$이면 $a + \lambda c = a$이므로 $a \in R$이고, 따라서 $a$는 $\gamma$의 상에 들지 않는다.

$-c \ne 0$이다. $t \in [0, 1]$에서 $w = (\gamma(t) - a)/(-c)$로 두고 $w \in \Omega$임을 보인다. 여기서 $\Omega$는 [[principal-logarithm|주 로그]]의 것이다. $w \notin \Omega$라 하면, $\Omega$의 정의에 의해 $w = \iota(x)$인 실수 $x \le 0$이 있다. 그러면
$$
\gamma(t) - a = \iota(x)(-c) = \iota(-x)\, c
$$
이고([[complex-field]]의 (2)의 (i)의 $\iota(-x) = -\iota(x)$) $0 \le -x$이므로 $\gamma(t) = a + (-x)c \in R$이다. 이것은 $\gamma$의 상이 $R$과 만나지 않는다는 가정과 어긋난다. 따라서 모든 $t$에서 $(\gamma(t) - a)/(-c) \in \Omega$이고, [[properties-of-winding-number|감는 수의 성질]]의 (6)을 $-c$에 쓰면 $W(\gamma, a) = 0$이다.

마지막 문장은 이것의 대우이다.
:::

:::exercise[$\exp(2it) + \tfrac{1}{2}\exp(-it)$를 따라가는 적분]
$t \in [0, 2\pi]$에서의 값이
$$
\gamma(t) = \exp(2it) + \tfrac{1}{2}\exp(-it)
$$
인 함수 $\gamma : [0, 2\pi] \to \mathbb{C}$를 생각한다.

1. $\gamma$가 닫힌 C¹ 경로이고, [[winding-number-as-integral|감는 수와 경로 적분]]의 (1)의 $\hat\gamma$가 $\eta_2 + \tfrac{1}{2}\eta_{-1}$임을 보여라.
2. 다음 두 경로 적분을 구하여라.
   $$
   \int_\gamma \frac{1}{z}\,dz, \qquad \int_\gamma \frac{1}{z - 3}\,dz
   $$
:::

:::solution
"감는 수의 성질의 ($n$)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호이고, "적분 공식"은 감는 수와 경로 적분의 (1)이다.

**1.** [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)을 $c_0 = 2i$와 $c_0 = -i$에 쓰면 $t$에서의 값이 $\exp(2it)$, $\exp(-it)$인 함수 $\mathbb{R} \to \mathbb{C}$는 연속미분가능하고, 같은 항목의 (2)에 의해 그것을 $[0, 2\pi]$로 제한한 함수도 그렇다. 같은 항목의 (4)에 의해 $\gamma$는 연속미분가능하므로 [[path-in-the-complex-plane|경로]]의 뜻으로 $[0, 2\pi]$ 위의 C¹ 경로이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)를 $x = 0$, $k = 2$와 $k = -1$에 쓰고 [[complex-exponential-function|복소 지수함수]]의 (3)의 $\exp(0) = 1$을 쓰면
$$
\begin{aligned}
\gamma(2\pi) &= \exp(4\pi i) + \tfrac{1}{2}\exp(-2\pi i) \\
&= \tfrac{3}{2} = \gamma(0)
\end{aligned}
$$
이므로 $\gamma$는 닫힌 경로이다.

적분 공식의 $\hat\gamma$는 $t \in [0, 1]$에서 $\hat\gamma(t) = \gamma(2\pi t)$이다. 함수 $e$의 정의 $e(s) = \exp(2\pi i s)$([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]])와 $\eta_n(t) = e(nt)$([[fundamental-group-of-circle|원의 기본군]])에 의해
$$
\begin{aligned}
\hat\gamma(t) &= \exp(2\pi i \cdot 2t) \\
&\quad + \tfrac{1}{2}\exp(2\pi i \cdot (-t)) \\
&= \eta_2(t) + \tfrac{1}{2}\eta_{-1}(t)
\end{aligned}
$$
이다.

**2.** *$\displaystyle\int_\gamma \frac{1}{z}\,dz$.* $f = \eta_2$, $g = \tfrac{1}{2}\eta_{-1}$로 두면 둘 다 시작점과 끝점이 $1$인 연속 경로이고, 값이 $\mathbb{T}$에 들므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 모든 $t$에서 $|g(t)| = \tfrac{1}{2} < 1 = |f(t)|$이다. [[dog-on-a-leash|목줄 보조정리]]의 (3)에 의해 $0$은 $\hat\gamma = f + g$의 상에 들지 않고, 감는 수의 성질의 (5)의 (ii)와 함께
$$
W(\hat\gamma, 0) = W(\eta_2, 0) = 2
$$
이다. $s \in [0, 2\pi]$를 $t = s/(2\pi) \in [0, 1]$에 대응시키면 $\gamma(s) = \hat\gamma(t)$이므로 $\gamma$의 상과 $\hat\gamma$의 상은 같고, $0$은 $\gamma$의 상에 들지 않는다. 적분 공식에 의해
$$
\int_\gamma \frac{1}{z}\,dz = 2\pi i \cdot 2 = 4\pi i
$$
이다.

*$\displaystyle\int_\gamma \frac{1}{z - 3}\,dz$.* [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 절댓값의 (3)에 의해 모든 $t$에서
$$
\begin{aligned}
|\hat\gamma(t)| &\le |\eta_2(t)| + \tfrac{1}{2}|\eta_{-1}(t)| \\
&= \tfrac{3}{2} < 3 = |3|
\end{aligned}
$$
이다. 감는 수의 성질의 (8)에 의해 $3$은 $\hat\gamma$의 상, 곧 $\gamma$의 상에 들지 않고 $W(\hat\gamma, 3) = 0$이다. 적분 공식에 의해 이 적분은 $2\pi i \cdot 0 = 0$이다.

(수치 확인: $[0, 2\pi]$를 $20$만 등분해 사다리꼴 공식으로 $\int_0^{2\pi} \gamma'(t)/\gamma(t)\,dt$를 계산하면 $12.56637\ldots i = 4\pi i$이고, $\gamma'(t)/(\gamma(t) - 3)$의 적분은 $10^{-15}$ 이하였다.)
:::

:::exercise[$z^k$이 유도하는 준동형]
$k$를 정수라 하고, $\mathbb{C} - \{0\}$에 부분공간 위상을 준다. $z \in \mathbb{C} - \{0\}$에서의 값이 $z^k$인 함수를 $h_k$라 하자.

1. $h_k : \mathbb{C} - \{0\} \to \mathbb{C} - \{0\}$가 연속이고 $h_k(1) = 1$임을 보여라.
2. $\Psi : \pi_1(\mathbb{C} - \{0\}, 1) \to \mathbb{Z}$를 $\Psi([\gamma]) = W(\gamma, 0)$으로 정한 함수라 하자. 밑점 $1$에서의 유도 준동형 $(h_k)_*$에 대하여, 모든 $a \in \pi_1(\mathbb{C} - \{0\}, 1)$에서 $\Psi\bigl((h_k)_*(a)\bigr) = k\,\Psi(a)$임을 보여라.
3. $(h_k)_*$가 단사인 것은 정확히 $k \ne 0$일 때이고, 전사인 것은 정확히 $k = 1$이거나 $k = -1$일 때임을 보여라.
:::

:::solution
"거듭제곱의 ($n$)"은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 번호이고, "연산의 연속의 ($n$)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이다.

**1.** 거듭제곱의 (2)에 의해 $z \ne 0$이면 $z^k \ne 0$이므로 $h_k$의 값은 $\mathbb{C} - \{0\}$에 든다. 포함함수 $j : \mathbb{C} - \{0\} \to \mathbb{C}$는 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (1)). $k \ge 0$이면 연산의 연속의 (3)에 의해 $j^k$가 연속이다. $k < 0$이면 $j$의 값이 $0$이 아니므로 연산의 연속의 (4)의 (i)에 의해 $1/j$가 연속이고, (3)에 의해 $(1/j)^{-k}$가 연속이며, 음의 지수의 정의(거듭제곱 항목의 정의)에 의해 그 값은 $(z^{-1})^{-k} = z^k$이다. 어느 경우나 값이 $z^k$인 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$가 연속이므로, 부분공간 위상과 연속의 (3)의 (i)에 의해 공역을 $\mathbb{C} - \{0\}$로 둔 $h_k$도 연속이다. 거듭제곱의 (3)에 의해 $1^k = 1$이다.

**2.** $\gamma$를 $1$에서의 $\mathbb{C} - \{0\}$의 닫힌 연속 경로라 하자. [[induced-homomorphism|유도 준동형]]의 정의에 의해 $(h_k)_*([\gamma]) = [h_k \circ \gamma]$이고, $h_k \circ \gamma$는 $t$에서의 값이 $\gamma(t)^k$인 연속 경로, 곧 [[properties-of-winding-number|감는 수의 성질]]의 기호로 $\gamma^k$이다. 성질의 (4)에 의해
$$
\begin{aligned}
&\Psi\bigl((h_k)_*([\gamma])\bigr) \\
&\quad = W(\gamma^k, 0) = k\, W(\gamma, 0) \\
&\quad = k\,\Psi([\gamma])
\end{aligned}
$$
이다.

**3.** [[punctured-plane-not-simply-connected|원점을 뺀 평면의 기본군]]의 (1)에 의해 $\Psi$는 동형사상이고 특히 전단사이다. 정수 $n$을 $kn$으로 보내는 함수를 $m_k : \mathbb{Z} \to \mathbb{Z}$라 하면 2에 의해 $\Psi \circ (h_k)_* = m_k \circ \Psi$이므로 $(h_k)_* = \Psi^{-1} \circ m_k \circ \Psi$이다. 전단사와 합성해도 단사와 전사는 바뀌지 않으므로, $(h_k)_*$가 단사인 것은 정확히 $m_k$가 단사일 때이고 전사인 것은 정확히 $m_k$가 전사일 때이다.

*단사.* $k \ne 0$이고 $kn = kn'$이면 $k(n - n') = 0$이므로 $n = n'$이다. $k = 0$이면 $m_0(0) = m_0(1) = 0$이므로 단사가 아니다.

*전사.* $k = \pm 1$이면 모든 정수 $n$에서 $m_k(kn) = k^2 n = n$이므로 전사이다. 거꾸로 $m_k$가 전사이면 $kn = 1$인 정수 $n$이 있다. 그러면 $k \ne 0$, $n \ne 0$이므로 $|k| \ge 1$, $|n| \ge 1$이고 $|k|\,|n| = 1$이므로 $|k| = 1$, 곧 $k = 1$이거나 $k = -1$이다.

예를 들어 $h_2$는 단사인 준동형을 유도하지만 $[\eta_1]$은 그 상에 들지 않는다. $W(\eta_1, 0) = 1$이 짝수가 아니기 때문이다.
:::

:::exercise[끝을 묶지 않은 호모토피 $e(ts)$]
$(s, t) \in [0, 1] \times [0, 1]$에서의 값이 $H(s, t) = e(ts)$인 함수 $H : [0, 1] \times [0, 1] \to \mathbb{C}$를 생각한다. $[0, 1] \times [0, 1]$에는 곱위상을 준다.

1. $H$가 연속이고 $0$이 $H$의 상에 들지 않음을 보여라.
2. $H_0$과 $H_1$이 시작점과 끝점이 같은 연속 경로임을 보이고 $W(H_0, 0)$과 $W(H_1, 0)$을 구하여라. 여기서 $H_t$는 $s$에서의 값이 $H(s, t)$인 함수이다.
3. [[properties-of-winding-number|감는 수의 성질]]의 (2)의 (i)의 결론 $W(H_0, 0) = W(H_1, 0)$은 이 $H$에서 성립하는가? 성립하지 않는다면 그 (i)의 가정 가운데 무엇이 깨졌는가?
:::

:::solution
**1.** [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 두 사영은 연속이므로, [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 $(s, t)$를 $ts$로 보내는 함수 $[0, 1] \times [0, 1] \to \mathbb{R}$는 연속이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속이고, 포함함수 $\mathbb{T} \to \mathbb{C}$도 연속이다([[subspace-and-continuity]]의 (1)). 연속함수의 합성으로서 $H$는 연속이다([[composition-of-continuous-maps|연속함수의 합성]]의 (1)). $H$의 값은 모두 $\mathbb{T}$에 들고 $|0| = 0 \ne 1$이므로 $0$은 $H$의 상에 들지 않는다.

**2.** $H_0(s) = e(0) = 1$이므로 $H_0$은 $1$의 상수 연속 경로이고, 감는 수의 성질의 (5)의 (i)에 의해 $W(H_0, 0) = 0$이다. $H_1(s) = e(s) = \eta_1(s)$이므로([[fundamental-group-of-circle|원의 기본군]]의 $\eta_n$의 정의) $H_1 = \eta_1$이고, 감는 수의 성질의 (5)의 (ii)에 의해 $W(H_1, 0) = 1$이다.

**3.** 성립하지 않는다: $0 \ne 1$이다. $H$는 연속이고 $0$은 그 상에 들지 않으므로, 깨진 것은 "모든 $t$에서 $H(0, t) = H(1, t)$"라는 가정이다. 실제로 $H(0, t) = e(0) = 1$이고 $H(1, t) = e(t)$인데, $t = \tfrac{1}{2}$이면 $\tfrac{1}{2} - 0 \notin \mathbb{Z}$이므로 닫힌구간의 두 끝을 붙인 원의 (1)의 (ii)에 의해 $e(\tfrac{1}{2}) \ne e(0) = 1$이다. 같은 (1)의 (ii)에 의해 $0 < t < 1$이면 $H_t(0) \ne H_t(1)$이므로 그런 $H_t$에는 감는 수가 정해지지도 않는다. 곧 $H$는 상수 경로 $H_0$에서 $\eta_1$까지 $0$을 지나지 않고 연속으로 바뀌지만, 중간의 경로가 닫혀 있지 않아 감는 수가 보존되지 않는다.
:::
