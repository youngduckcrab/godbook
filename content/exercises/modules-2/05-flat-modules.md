---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Pure ideals 절, Lemma 04PS 의 (1), (5), (6), algebra.tex:26210–26266 — 문제 '몫환 가군이 평탄할 조건'과 같은 발상(R/I 가 평탄한 것과 모든 x ∈ I 에 x = yx 인 y ∈ I 가 있는 것이 같고, 1 − y = ∏(1 − y_i) 로 여러 원소를 한꺼번에 다룬다)"
added: 2026-12-29
---

:::exercise[법 n의 정수 위에서 평탄한 순환 가군]
$n$은 $2$ 이상인 정수, $d$는 $n$의 양의 약수이고 $e = \dfrac{n}{d}$라 하자. 환 $R = \mathbb{Z}_n$ 위의 가군 $M = R/[d]R$를 생각한다.

1. $M$이 평탄한 것은 정확히 $\gcd(d, e) = 1$일 때임을 보여라.
2. $n = 36$일 때 $M$이 평탄한 $d$를 모두 구하라.
:::

:::solution
**1.** 먼저 $\operatorname{Ann}_R([d]) = [e]R$이다. $[r][d] = [0]$인 것은 정확히 $n = de$가 $rd$를 나눌 때, 곧 $e$가 $r$를 나눌 때이기 때문이다.

*평탄하면 서로소이다.* $M$이 평탄하면 [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]의 (2)에 의해 $\mu_{[d]R}$는 단사이고, 그 항목의 (3)에 의해
$$
\begin{aligned}
\{x \in M : [d]x = 0\} &= \operatorname{Ann}_R([d])M \\
&= [e]M
\end{aligned}
$$
이다. $[d]$는 $M = R/[d]R$의 모든 원소를 $0$으로 만들므로 왼쪽은 $M$이다. 따라서 $M = [e]M$이고, $[1] + [d]R \in [e]M$에서 $[1] - [e][v] \in [d]R$인 정수 $v$가 있다. 곧 $1 - ev - du$가 $n$의 배수인 정수 $u$, $v$가 있다. $d$와 $e$의 공약수는 $n$을 나누므로 $1$을 나눈다. 그러므로 $\gcd(d, e) = 1$이다.

*서로소이면 평탄하다.* $\gcd(d, e) = 1$이면 [[bezout-identity|베주 항등식]]에 의해 $ud + ve = 1$인 정수 $u$, $v$가 있다. 따라서 $[1] = [u][d] + [v][e]$이고 $R = [d]R + [e]R$이다. $x \in [d]R \cap [e]R$이면 $[d][e] = [0]$이므로 $[e]x = [0]$이고 $[d]x = [0]$이다. 그러므로 $x = [u][d]x + [v][e]x = [0]$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $R$는 $[d]R$와 $[e]R$의 내부 직합이고, 그 항목의 (5)에 의해 $M = R/[d]R \cong [e]R$이다. [[flat-module|평탄 가군]]의 (3)에 의해 $R$는 평탄하고, (2)에 의해 두 부분가군 $[d]R$, $[e]R$도 평탄하며 그것과 동형인 $M$도 평탄하다.

$d = 1$이면 $M$은 영가군이고 $d = n$이면 $M \cong R$이다. 두 경우 모두 $\gcd(d, e) = 1$이다.

**2.** $36 = 2^2 \cdot 3^2$이다. $\gcd(d, 36/d) = 1$인 것은 정확히 $2$와 $3$이 각각 $d$와 $36/d$ 가운데 하나에만 나타날 때이므로 $d$는 $1$, $4$, $9$, $36$이다. 나머지 약수 $2$, $3$, $6$, $12$, $18$에서는 $\gcd(d, 36/d)$가 차례로 $2$, $3$, $6$, $3$, $2$이다.
:::

:::exercise[주 아이디얼이 아닌 아이디얼 안의 관계]
$\theta \in \mathbb{C}$는 $\theta^2 = -6$인 수이고 $R = \{m + n\theta : m, n \in \mathbb{Z}\}$라 하자. $R$는 $1$을 품는 $\mathbb{C}$의 부분환이므로 정역이다. $P = 2R + \theta R$로 두면 $x_1 = 2$, $x_2 = \theta$는
$$
\theta \cdot x_1 + (-2) \cdot x_2 = 0
$$
을 만족한다. 이것은 $R$-가군 $P$의 관계이다.

1. $PP = 2R$임을 보이고, $P$가 평탄함을 보여라.
2. 이 관계가 자명하다는 것을 보여 주는 $k$, $y_j \in P$, $a_{ij} \in R$를 찾아라.
3. 2의 $k$를 $1$로 할 수는 없음을 보여라.
:::

:::solution
**1.** $PP$는 $2 \cdot 2 = 4$, $2\theta$, $\theta^2 = -6$으로 생성되고, 셋 다 $2R$에 속하므로 $PP \subseteq 2R$이다. 또 $2 = -4 - \theta^2 \in PP$이므로 $PP = 2R$이다. $2 \ne 0$이므로 $P$는 가역 아이디얼이고, [[projective-ideals|정역의 사영 아이디얼과 가역 아이디얼]]의 (1)에 의해 사영 가군이다. [[flat-module|평탄 가군]]의 (3)에 의해 $P$는 평탄하다. [[equational-criterion-for-flatness|평탄성의 방정식 판정]]의 (2)에 의해 $P$의 모든 관계는 자명하므로, 2의 답은 반드시 있다.

**2.** $k = 2$, $y_1 = 2$, $y_2 = \theta$로 두고
$$
\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} = \begin{pmatrix} -2 & -\theta \\ -\theta & 3 \end{pmatrix}
$$
으로 두자. $\theta^2 = -6$이므로
$$
\begin{aligned}
a_{11}y_1 + a_{12}y_2 &= -4 - \theta^2 = 2 = x_1, \\
a_{21}y_1 + a_{22}y_2 &= -2\theta + 3\theta = \theta = x_2
\end{aligned}
$$
이고
$$
\begin{aligned}
\theta a_{11} + (-2)a_{21} &= -2\theta + 2\theta = 0, \\
\theta a_{12} + (-2)a_{22} &= -\theta^2 - 6 = 0
\end{aligned}
$$
이다.

첫 줄은 1의 등식 $2 = -4 - \theta^2$이다. 둘째 행은 관계의 계수가 $\theta a_{1j} = 2a_{2j}$를 요구하므로 첫 행으로 정해진다.

**3.** $k = 1$이면 $y \in P$와 $a_1, a_2 \in R$가 있어 $2 = a_1y$이고 $\theta = a_2y$이다. 그러면 $P = 2R + \theta R \subseteq yR \subseteq P$이므로 $P = yR$이다. 이것이 불가능함을 보이자.

$m, n \in \mathbb{Z}$일 때 $N(m + n\theta) = m^2 + 6n^2$으로 두자. $\theta$는 실수 $\sqrt{6}$이나 $-\sqrt{6}$에 $i$를 곱한 수이므로 이것은 $m + n\theta$의 절댓값의 제곱이고, 따라서 $N(ab) = N(a)N(b)$이다. $2 = a_1y$, $\theta = a_2y$에서 자연수 $N(y)$는 $N(2) = 4$와 $N(\theta) = 6$을 나누므로 $1$이나 $2$이다.

- $m^2 + 6n^2 = 2$인 정수 $m$, $n$은 없다. $n \ne 0$이면 왼쪽이 $6$ 이상이고, $n = 0$이면 $m^2 = 2$인데 그런 정수는 없다.
- $N(y) = 1$이면 같은 까닭으로 $y$는 $1$이나 $-1$이고 $P = R$이다. 그런데 $P$의 원소
  $$
  \begin{aligned}
  &2(m + n\theta) + \theta(m' + n'\theta) \\
  &\quad = (2m - 6n') + (2n + m')\theta
  \end{aligned}
  $$
  에서 $2m - 6n'$은 짝수이므로 $1 \notin P$이다.

두 경우 모두 모순이므로 $k = 1$로는 관계가 자명하다는 것을 보일 수 없다.
:::

:::exercise[꼬임 없는 가군과의 텐서곱]
$D$가 정역이고 $M$, $N$이 $D$-가군이라 하자.

1. $M$이 평탄하고 $N$이 꼬임 없는 가군이면 $M \otimes_D N$은 꼬임 없는 가군임을 보여라.
2. $M$과 $N$이 둘 다 꼬임 없는 가군이라는 것만으로는 $M \otimes_D N$이 꼬임 없는 가군이라고 할 수 없음을 보여라.
:::

:::solution
**1.** $a \in D$이고 $a \ne 0$이라 하자. $m_a : N \to N$을 $y$를 $ay$로 보내는 $D$-준동형이라 하자. $N$이 꼬임 없는 가군이므로 $m_a$는 단사이다. $M$이 평탄하므로 $i_M \otimes m_a : M \otimes_D N \to M \otimes_D N$도 단사이다. 이 준동형은 순수 텐서 $x \otimes y$를 $x \otimes ay = a(x \otimes y)$로 보내므로, [[tensor-product-of-modules|가군의 텐서곱]]의 (4)의 마지막 문장에 의해 $a$를 곱하는 준동형과 같다. 따라서 $at = 0$인 $t \in M \otimes_D N$은 $0$뿐이다. $a$는 $0$이 아닌 아무 원소이므로 $M \otimes_D N$에는 $0$이 아닌 꼬임 원소가 없다.

**2.** $F$가 체이고 $D = F[X, Y]$, $I = \{Xp + Yq : p, q \in D\}$라 하자. [[torsion-submodule|꼬임 부분가군]]의 (6)의 (ii)에 의해 $D$는 꼬임 없는 $D$-가군이고, (4)에 의해 그 부분가군 $I$도 그렇다. 그러나 [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (3)의 (i)에 의해 $I \otimes_D I$의 원소 $t = X \otimes Y - Y \otimes X$는 $0$이 아니고 $Xt = 0$이다. $X \ne 0$이므로 $t$는 $0$이 아닌 꼬임 원소이다. 1과 견주면 $I$는 평탄하지 않다.
:::

:::exercise[합과 교집합의 평탄성]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, $M_1$과 $M_2$가 $R$-가군 $M$의 부분가군이라 하자.

1. $M_1 + M_2$가 평탄하면, $M_1 \cap M_2$가 평탄한 것은 정확히 $M_1$과 $M_2$가 둘 다 평탄할 때임을 보여라.
2. $M_1$, $M_2$, $M_1 \cap M_2$가 모두 평탄하지만 $M_1 + M_2$는 평탄하지 않은 예를 들어라.
3. 1에서 $M_1 + M_2$가 평탄하다는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $\varphi(x) = (x, -x)$와 $\psi(a, b) = a + b$로 정한
$$
\begin{aligned}
0 \to M_1 \cap M_2 &\xrightarrow{\varphi} M_1 \oplus M_2 \\
&\xrightarrow{\psi} M_1 + M_2 \to 0
\end{aligned}
$$
은 짧은 완전열이다. $\varphi$는 단사이고 $\psi$는 전사이며 $\psi \circ \varphi$는 영 준동형이다. $\psi(a, b) = 0$이면 $a = -b$는 $M_1$과 $M_2$에 모두 속하고 $(a, b) = \varphi(a)$이다.

오른쪽 끝 $M_1 + M_2$가 평탄하므로, [[flatness-in-exact-sequences|완전열과 평탄성, 국소 판정]]의 (2)에 의해 $M_1 \oplus M_2$가 평탄한 것은 정확히 $M_1 \cap M_2$가 평탄할 때이다. [[flat-module|평탄 가군]]의 (2)에 의해 $M_1 \oplus M_2$가 평탄한 것은 정확히 $M_1$과 $M_2$가 둘 다 평탄할 때이다.

**2.** $F$가 체이고 $R = M = F[X, Y]$, $M_1 = XR$, $M_2 = YR$라 하자. $R$는 정역이므로 $0$이 아닌 $f \in R$마다 $r$를 $fr$로 보내는 함수 $R \to fR$는 동형사상이고, 평탄 가군의 (3)과 (2)에 의해 $fR$는 평탄하다. 따라서 $M_1$과 $M_2$는 평탄하다.

$M_1 \cap M_2 = XYR$이다. $XYR \subseteq M_1 \cap M_2$는 분명하다. 거꾸로 $f = Yq$이고 $f \in XR$이라 하자. $XR$의 원소에서는 $X$의 지수가 $0$인 단항식의 계수가 모두 $0$이다. $f$에서 $X^iY^{j+1}$의 계수는 $q$에서 $X^iY^j$의 계수이므로, $q$에서도 $X$의 지수가 $0$인 단항식의 계수는 모두 $0$이다. 따라서 $q = Xq'$인 $q' \in R$가 있고 $f = XYq'$이다. 그러므로 $M_1 \cap M_2 = XYR$도 평탄하다.

한편 $M_1 + M_2 = \{Xp + Yq : p, q \in R\}$는 평탄 가군의 (9)에 의해 평탄하지 않다.

**3.** 2의 $R$와 $I = \{Xp + Yq : p, q \in R\}$에 대하여 $M = R$, $M_1 = I$, $M_2 = \{0\}$으로 두면 $M_1 \cap M_2 = \{0\}$은 평탄하지만 $M_1$은 평탄하지 않다. 이때 $M_1 + M_2 = I$는 평탄하지 않다.
:::

:::exercise[몫환 가군이 평탄할 조건]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며 $I$가 $R$의 아이디얼이라 하자.

1. $R$-가군 $R/I$가 평탄한 것은 정확히, 모든 $a \in I$에 대하여 $a = ab$인 $b \in I$가 있을 때임을 보여라.
2. $R/I$가 평탄하고 $I$가 유한생성이면, $I = eR$이고 $e^2 = e$인 $e \in R$가 있음을 보여라. 또 $R/I$가 사영 가군임을 보여라.
:::

:::solution
$\bar{r} = r + I$로 쓴다.

**1.** *평탄하면 조건이 성립한다.* $R/I$가 평탄하고 $a \in I$라 하자. [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]의 (2)와 (3)에 의해
$$
\begin{aligned}
&\{x \in R/I : ax = 0\} \\
&\quad = \operatorname{Ann}_R(a)(R/I)
\end{aligned}
$$
이다. $a \in I$이므로 $a\bar{1} = 0$이고, 따라서 $\bar{1} \in \operatorname{Ann}_R(a)(R/I)$이다. 오른쪽의 원소는 $c_k \in \operatorname{Ann}_R(a)$인 유한 합 $\sum_k c_k\bar{r_k}$, 곧 $c \in \operatorname{Ann}_R(a)$인 $\bar{c}$이다. 그러므로 $1 - c \in I$이고 $ca = 0$인 $c \in R$가 있다. $b = 1 - c$로 두면 $b \in I$이고 $ab = a - ac = a$이다.

*조건이 성립하면 평탄하다.* 아이디얼 판정의 (2)의 (v)를 확인하자. $f_1, \dots, f_n \in R$와 $r_1, \dots, r_n \in R$가 $\sum_{i=1}^{n} f_i\bar{r_i} = 0$을 만족한다고 하고 $J = \operatorname{span}_R(f_1, \dots, f_n)$이라 하자. $a = \sum_{i=1}^{n} f_ir_i$는 $J$의 원소이고 $I$의 원소이다. 조건에 의해 $a = ab$인 $b \in I$가 있다. $J \otimes_R (R/I)$에서
$$
\begin{aligned}
\sum_{i=1}^{n} f_i \otimes \bar{r_i} &= \sum_{i=1}^{n} f_ir_i \otimes \bar{1} = a \otimes \bar{1} \\
&= ab \otimes \bar{1} = a \otimes \bar{b} = 0
\end{aligned}
$$
이다. $a \in J$이므로 이 계산은 모두 $J \otimes_R (R/I)$ 안의 것이다. 따라서 $R/I$는 평탄하다.

**2.** $I = a_1R + \cdots + a_nR$라 하자($n \ge 0$). 1에 의해 각 $i$에서 $a_i = a_ib_i$인 $b_i \in I$가 있다.
$$
e = 1 - (1 - b_1)(1 - b_2) \cdots (1 - b_n)
$$
으로 두자. 곱을 전개하면 $1$을 뺀 모든 항에 어떤 $b_i$가 곱해져 있으므로 $e \in I$이다. $a_i(1 - b_i) = 0$이므로 모든 $i$에서 $a_i(1 - e) = 0$이고, 따라서 모든 $a \in I$에서 $a = ae$이다. $a = e$로 두면 $e = e^2$이고, $I \subseteq eR \subseteq I$이므로 $I = eR$이다($n = 0$이면 $e = 0$이다).

$I$가 유한생성이므로 [[finitely-presented-module|유한 표시 가군]]의 (6)의 (ii)에 의해 $R/I$는 유한 표시이고, 평탄하므로 [[finitely-presented-flat-module|유한 표시 평탄 가군은 사영]]의 (1)에 의해 사영 가군이다.
:::

:::exercise[모든 원소가 제곱과 같은 환]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, 모든 $a \in R$에서 $a^2 = a$라 하자.

1. $R$의 모든 유한생성 아이디얼이 주 아이디얼임을 보여라.
2. 모든 $R$-가군이 평탄함을 보여라.
3. $R$가 $\mathbb{N}$에서 $\mathbb{Z}_2$로의 함수 전체의 집합에 점마다의 덧셈과 곱셈을 준 환이고, $I$가 $f(m) \ne [0]$인 $m$이 유한 개인 $f \in R$ 전체라 하자. $R$-가군 $R/I$는 순환 가군이고 평탄하지만 사영 가군이 아님을 보여라. 유한 표시 평탄 가군은 사영의 (1)과 (2)에서 $R/I$가 만족하지 않는 가정은 각각 무엇인가?
:::

:::solution
**1.** $a, b \in R$이고 $c = a + b - ab$라 하자. $c \in aR + bR$이고
$$
\begin{aligned}
ac &= a^2 + ab - a^2b \\
&= a + ab - ab = a, \\
bc &= ab + b^2 - ab^2 \\
&= ab + b - ab = b
\end{aligned}
$$
이므로 $aR + bR = cR$이다. 생성원의 개수에 대한 귀납으로 $a_1R + \cdots + a_nR$는 주 아이디얼이다. $n = 0$이면 $\{0\} = 0R$이다.

**2.** $M$이 $R$-가군이라 하자. 1과 [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]의 (4)에 의해, 모든 $a \in R$에서
$$
\{x \in M : ax = 0_M\} \subseteq \operatorname{Ann}_R(a)M
$$
임을 보이면 된다. 거꾸로의 포함은 그 항목의 (3)에 의해 늘 성립한다. $ax = 0_M$이면 $x = x - ax = (1 - a)x$이다. $(1 - a)a = a - a^2 = 0$이므로 $1 - a \in \operatorname{Ann}_R(a)$이고 $x \in \operatorname{Ann}_R(a)M$이다.

**3.** $\mathbb{Z}_2$에서 $[0]^2 = [0]$, $[1]^2 = [1]$이므로 모든 $f \in R$에서 $f^2 = f$이다. $I$가 아이디얼인 것은 $f, g \in I$와 $h \in R$에서 $f + g$와 $hf$가 $[0]$이 아닌 점이 유한 개뿐이기 때문이다. $R/I$는 $1 + I$로 생성되므로 순환 가군이고, 2에 의해 평탄하다.

$I$는 유한생성이 아니다. $f_1, \dots, f_n \in I$라 하자. 어떤 $f_i$에서라도 $f_i(m) \ne [0]$인 $m$은 모두 합해 유한 개이므로, 모든 $i$에서 $f_i(m) = [0]$인 $m \in \mathbb{N}$이 있다. $f_1R + \cdots + f_nR$의 원소는 모두 $m$에서 값이 $[0]$이다. 그런데 $m$에서만 값이 $[1]$이고 다른 점에서 값이 $[0]$인 함수는 $I$에 속하므로 $f_1R + \cdots + f_nR \ne I$이다.

[[finitely-presented-module|유한 표시 가군]]의 (6)의 (ii)에 의해 $R/I$는 유한 표시가 아니다. [[finitely-presented-flat-module|유한 표시 평탄 가군은 사영]]의 (1)에 의해 사영 가군은 유한 표시이므로 $R/I$는 사영 가군이 아니다.

그 항목의 (1)에서 빠진 가정은 유한 표시라는 것이다. (2)에서 빠진 가정은 $R$의 극대 조건이다. $R/I$는 유한생성이고 평탄하지만 사영 가군이 아니므로, (2)에 의해 $R$는 극대 조건을 갖지 않는다.
:::
