---
title: 해가 생성하는 환과 피카르–베시오 확대의 유일성
title_en: The Solution Ring Is Simple, and Uniqueness of Picard–Vessiot Extensions
aliases: [피카르–베시오 확대의 유일성, 피카르–베시오 환, 상수 계수의 미분 아이디얼, uniqueness of Picard-Vessiot extensions, Picard-Vessiot ring]
kind: theorem
field: field-theory
msc: ["12H05", "13N15"]
level: undergrad
summary: 상수체가 대수적으로 닫혀 있으면 기본해 행렬의 성분이 만족하는 관계 전체는 극대 미분 아이디얼이다. 곧 해가 생성하는 환은 단순 미분환이다. 이것에서 같은 방정식의 피카르–베시오 확대가 동형을 빼고 하나뿐이라는 것이 나온다. 상수 계수의 다항식이 미분 아이디얼을 생성한다는 것이 열쇠이다.
requires: [derivation-of-a-ring, differential-constants, differential-homomorphism, coordinate-ring-of-invertible-matrices, simple-differential-ring, picard-vessiot-extension, existence-of-picard-vessiot-extensions, universal-property-of-field-of-fractions, algebraically-closed-field, maximal-condition-on-submodules, characteristic-of-a-ring, automorphism-group-of-extension]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, Lemma 2.4, Corollary 2.5, pp.5–6; Corollary 2.11, pp.8–9; Corollary 2.13, p.9"
    checked: original
    note: "Lemma 2.4 의 증명에 (1)과 같은 최소 길이의 논법이 있다. 출처는 텐서곱의 원소를 상수로 된 기저로 쓰고, 해가 생성하는 환이 단순하다는 것(Corollary 2.5)을 존재 정리로 만든 단순한 환과의 비교에서 얻는다. 이 항목은 다항식의 항의 수로 (1)을 증명하고, (3)은 영점정리로 얻은 상수행렬만큼 옮긴 아이디얼의 오름차순 열이 멈춘다는 것으로 증명하며 존재 정리를 쓰지 않는다."
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.2 뒤의 문단과 Examples 1.3.3 의 1), p.11"
    checked: original
    note: "출처는 상수체가 대수적으로 닫혔을 때의 유일성과, 분수체로 정한 것과 체로 정한 것이 같다는 것을 증명 없이 적고 다른 책의 1.2장을 가리킨다. 예시 '제곱근의 관계 아이디얼'은 출처의 1) Case 1 에서 α = 1/2 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 확대체, $a'$은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 미분 준동형, 미분 동형사상, 미분 아이디얼은 [[differential-homomorphism|미분체의 준동형]]의 것이다. $k[X, D^{-1}]$, 값 $P(G)$, $\mathfrak{a}E$는 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]], 단순 미분환과 극대 미분 아이디얼은 [[simple-differential-ring|단순 미분환]], $S_A$는 [[existence-of-picard-vessiot-extensions|피카르–베시오 확대의 존재]], 피카르–베시오 확대와 그것을 생성하는 기본해 행렬은 [[picard-vessiot-extension|피카르–베시오 확대]]의 것이다. $n$은 자연수이다.

**해의 관계 아이디얼.** $K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $A \in M_{n \times n}(K)$이며, $L$이 $K$의 미분 확대체이고 $F \in GL_n(L)$이 $F' = AF$를 만족한다고 하자.
$$
I_F = \{P \in S_A : P(F) = 0\}
$$
를 $F$의 **관계 아이디얼**이라 하고, $P(F)$($P \in S_A$) 전체인 $L$의 부분환을 $K[F, (\det F)^{-1}]$로 쓴다.

다음이 성립한다.

1. (상수로 된 생성원) $E$가 미분체이고 $C = \operatorname{Const}(E)$라 하자. $E[X, D^{-1}]$에 $E$의 미분을 늘이고 모든 $i$, $j$에서 $X_{i,j}' = 0$인 미분을 준다. $J$가 이 미분환의 미분 아이디얼이고 $J_0 = J \cap C[X, D^{-1}]$이면 $J = J_0E$이다.

아래에서 $K$, $A$는 위와 같고 $C = \operatorname{Const}(K)$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이다.

2. (상수행렬만큼 옮긴 영점) $L$이 $\operatorname{Const}(L) = C$인 $K$의 미분 확대체이고 $F \in GL_n(L)$이 $F' = AF$를 만족한다고 하자. $\mathfrak{m}$이 $S_A$의 진아이디얼인 미분 아이디얼이면, 모든 $P \in \mathfrak{m}$에서 $P(Fg) = 0$인 $g \in GL_n(C)$가 있다.
3. (단순성) $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F$가 $E$를 생성하는 기본해 행렬이면, $I_F$는 $S_A$의 극대 미분 아이디얼이고 $K[F, (\det F)^{-1}]$은 단순 미분환이다. $E$는 $K[F, (\det F)^{-1}]$의 분수체이다.
4. (유일성) $E_1$과 $E_2$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F_1$, $F_2$가 각각을 생성하는 기본해 행렬이라 하자.
   - (i) $g \in GL_n(C)$이고 모든 $P \in I_{F_1}$에서 $P(F_2g) = 0$이면, $K$의 원소를 고정하고 $\sigma(F_1) = F_2g$인 미분 준동형 $\sigma : E_1 \to E_2$가 정확히 하나 있고, $\sigma$는 미분 동형사상이다.
   - (ii) (i)과 같은 $g$가 있다. 따라서 $K$의 원소를 고정하는 미분 동형사상 $E_1 \to E_2$가 있다.
   - (iii) $\tau : E_1 \to E_2$가 $K$의 원소를 고정하는 미분 준동형이면 $\tau$는 미분 동형사상이고, $\tau(F_1) = F_2g$인 $g \in GL_n(C)$가 정확히 하나 있으며, 이 $g$는 (i)의 조건을 만족한다.
:::

:::english
Let $n$ be a natural number. The ring $S_A$ is $K[X, D^{-1}]$ with the derivation extending that of $K$ and satisfying $X' = AX$.

**The ideal of relations of a solution.** Let $K$ be a differential field of characteristic $0$, $A \in M_{n \times n}(K)$, $L$ a differential extension field of $K$ and $F \in GL_n(L)$ with $F' = AF$. Call
$$
I_F = \{P \in S_A : P(F) = 0\}
$$
the **ideal of relations** of $F$, and write $K[F, (\det F)^{-1}]$ for the subring of $L$ of all $P(F)$ with $P \in S_A$.

The following hold.

1. (Generators with constant coefficients) Let $E$ be a differential field and $C = \operatorname{Const}(E)$. Give $E[X, D^{-1}]$ the derivation extending that of $E$ with $X_{i,j}' = 0$ for all $i$, $j$. If $J$ is a differential ideal of this differential ring and $J_0 = J \cap C[X, D^{-1}]$, then $J = J_0E$.

Below, $K$ and $A$ are as above and $C = \operatorname{Const}(K)$ is algebraically closed.

2. (Zeros translated by a constant matrix) Let $L$ be a differential extension field of $K$ with $\operatorname{Const}(L) = C$ and $F \in GL_n(L)$ with $F' = AF$. If $\mathfrak{m}$ is a differential ideal of $S_A$ and a proper ideal, there is $g \in GL_n(C)$ with $P(Fg) = 0$ for all $P \in \mathfrak{m}$.
3. (Simplicity) If $E$ is a Picard–Vessiot extension of $K$ for $Y' = AY$ and $F$ is a fundamental solution matrix generating $E$, then $I_F$ is a maximal differential ideal of $S_A$ and $K[F, (\det F)^{-1}]$ is a simple differential ring. $E$ is the field of fractions of $K[F, (\det F)^{-1}]$.
4. (Uniqueness) Let $E_1$ and $E_2$ be Picard–Vessiot extensions of $K$ for $Y' = AY$, generated by fundamental solution matrices $F_1$ and $F_2$.
   - (i) If $g \in GL_n(C)$ and $P(F_2g) = 0$ for all $P \in I_{F_1}$, there is exactly one differential homomorphism $\sigma : E_1 \to E_2$ fixing the elements of $K$ with $\sigma(F_1) = F_2g$, and $\sigma$ is a differential isomorphism.
   - (ii) There is a $g$ as in (i). Hence there is a differential isomorphism $E_1 \to E_2$ fixing the elements of $K$.
   - (iii) If $\tau : E_1 \to E_2$ is a differential homomorphism fixing the elements of $K$, then $\tau$ is a differential isomorphism, there is exactly one $g \in GL_n(C)$ with $\tau(F_1) = F_2g$, and this $g$ satisfies the condition of (i).
:::

## 직관

기본해 행렬 $F$의 성분들은 $K$를 계수로 하는 여러 관계를 만족할 수 있습니다. 예컨대 $\det F$가 상수일 수도 있고, 성분 하나의 제곱이 $z$일 수도 있습니다. $I_F$는 그런 관계를 모두 모은 것입니다. (3)은 이 모임이 더 늘릴 수 없는 것이라고 말합니다. 관계를 하나라도 더 요구하면 미분을 거쳐 모순이 나옵니다.

증명의 요점은 좌표를 바꾸는 것입니다. $X$는 $X' = AX$를 따르며 움직이지만, $X = FZ$로 쓰면 $Z = F^{-1}X$는 움직이지 않습니다. 흐르는 강물에 배를 띄우면 배에서 본 물은 멈춰 있는 것과 같습니다. 움직이지 않는 좌표에서는 (1)에 의해 미분 아이디얼이 상수를 계수로 하는 식으로 생성되고, $C$가 대수적으로 닫혀 있으므로 그 식에는 실제 영점 $g \in GL_n(C)$가 있습니다. 이 $g$가 두 해를 잇는 상수행렬입니다.

유일성 (4)도 같은 논법입니다. $E_2$ 안에서 $F_1$과 똑같은 관계를 만족하는 행렬 $F_2g$를 찾으면 $F_1$을 그것으로 보내는 동형이 생깁니다.

## 증명

:::idea
(1)은 $J_0E$에 속하지 않는 원소 가운데 항의 수가 가장 적은 것을 잡아 미분으로 항을 줄인다. (2)는 $X$를 $FX$로 바꾸어 (1)의 미분으로 옮긴 뒤 영점정리를 쓴다. (3)은 $I_F \subseteq \mathfrak{m}$이면 $\mathfrak{m}$이 $I_F$를 $g$만큼 옮긴 것에 들어간다는 것과, 옮기기를 되풀이한 오름차순 열이 멈춘다는 것을 쓴다.
:::

:::hint
(1)에서 $f = X^{\mu} + \cdots$의 한 계수 $a$가 상수가 아니라 합시다. $f'$과 $(a^{-1}f)'$에서는 각각 어느 항이 사라지나요? 두 식을 섞어 $f$ 자신을 되찾을 수 있나요?
:::

:::proof
**1.** 이런 미분은 정확히 하나 있다(피카르–베시오 확대의 존재의 (1)). $D$는 상수 계수의 다항식이므로 $D' = 0$이다. $J_0 \subseteq J$이므로 $J_0E \subseteq J$이다. $J \ne J_0E$라 하고 모순을 얻는다. $J$의 원소에 $D$의 거듭제곱을 곱하면 $E[X]$의 원소가 되고, $D$는 가역원이므로 $J \cap E[X]$에 $J_0E$에 속하지 않는 원소가 있다. 그 가운데 $0$이 아닌 계수의 개수가 가장 적은 것을 $f = \sum_{\mu} a_{\mu}X^{\mu}$라 하자. $f \ne 0$이고, $0$이 아닌 계수 하나로 나누어 어떤 $\nu$에서 $a_{\nu} = 1$이라 해도 된다. 단항식의 미분은 $0$이므로
$$
f' = \sum_{\mu} a_{\mu}'X^{\mu}
$$
이다. $f' \in J \cap E[X]$이고 $a_{\nu}' = 0$이므로 $f'$은 $0$이 아닌 계수가 $f$보다 적다. 따라서 $f' \in J_0E$이다.

모든 $a_{\mu}'$이 $0$이면 $f \in C[X] \cap J \subseteq J_0$이므로 모순이다. 따라서 $a' \ne 0$인 계수 $a = a_{\mu}$가 있다. $a \ne 0$이고, $a^{-1}f$의 $X^{\mu}$의 계수는 $1$이므로 $(a^{-1}f)' \in J \cap E[X]$도 $0$이 아닌 계수가 $f$보다 적다. 따라서 $(a^{-1}f)' \in J_0E$이다. 그러면
$$
(a^{-1})'f = (a^{-1}f)' - a^{-1}f' \in J_0E
$$
이고 $(a^{-1})' = -a'a^{-2} \ne 0$이므로 $f \in J_0E$이다. 모순이다.

**2.** $L[X, D^{-1}]$에 두 미분을 생각한다. 하나는 $X' = AX$인 것이고 이것을 $S$, 다른 하나는 $X' = O$인 것이고 이것을 $S_0$이라 하자. 둘 다 $L$의 미분을 늘인 것이다. $S_A$는 $S$의 미분 부분환이다. 가역행렬의 좌표환의 (3)에 의해 $P$를 $P(FX)$로 보내는 함수 $\lambda : S \to S_0$은 환 동형사상이다. $S_0$에서 $(FX)' = F'X = AFX$이므로 $\lambda(X') = \lambda(X)'$이고, 미분체의 준동형의 (1)의 (iv)에 의해 $\lambda$는 미분 동형사상이다.

$\mathfrak{m}L$은 $S$의 미분 아이디얼이다. $a \in \mathfrak{m}$, $Q \in S$이면 $(aQ)' = a'Q + aQ' \in \mathfrak{m}L$이기 때문이다. 가역행렬의 좌표환의 (2)의 (iii)에 의해 $\mathfrak{m}L$은 진아이디얼이다. 따라서 $J = \lambda(\mathfrak{m}L)$은 $S_0$의 진아이디얼인 미분 아이디얼이고, (1)에 의해 $J_0 = J \cap C[X, D^{-1}]$에 대하여 $J = J_0L$이다. $1 \notin J_0$이고 $C$가 대수적으로 닫혀 있으므로, 가역행렬의 좌표환의 (6)에 의해 $J_0$의 모든 원소가 $0$이 되는 $g \in GL_n(C)$가 있다. $J$의 원소는 $J_0$의 원소와 $S_0$의 원소의 곱의 합이므로 $g$에서 $0$이다. $P \in \mathfrak{m}$이면 $\lambda(P) = P(FX) \in J$이므로 $P(Fg) = 0$이다.

**3.** $I = I_F$는 피카르–베시오 확대의 존재의 (2)에 의해 진아이디얼인 미분 아이디얼이다. $\mathfrak{m}$이 $I \subseteq \mathfrak{m}$인 진아이디얼인 미분 아이디얼이라 하자. (2)를 $L = E$에 쓰면 모든 $P \in \mathfrak{m}$에서 $P(Fg) = 0$인 $g \in GL_n(C)$가 있다. $P$를 $P(Xg)$로 보내는 환 동형사상을 $\rho : S_A \to S_A$라 하자(가역행렬의 좌표환의 (3)). $\rho(P)$의 $F$에서의 값이 $P(Fg)$이므로 $\mathfrak{m} \subseteq \rho^{-1}(I)$이다. 따라서
$$
I \subseteq \mathfrak{m} \subseteq \rho^{-1}(I)
$$
이다. $\rho^{-1}$을 거듭 쓰면 $S_A$의 아이디얼의 오름차순 열
$$
I \subseteq \rho^{-1}(I) \subseteq \rho^{-2}(I) \subseteq \cdots
$$
을 얻는다. $S_A$는 극대 조건을 가지므로(가역행렬의 좌표환의 (4)) [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (2)에 의해 $\rho^{-s}(I) = \rho^{-s-1}(I)$인 $s \ge 0$이 있고, $\rho^s$을 쓰면 $I = \rho^{-1}(I)$이다. 따라서 $\mathfrak{m} = I$이고 $I$는 극대 미분 아이디얼이다.

미분체의 준동형의 (3)의 (ii)에 의해 $K[F, (\det F)^{-1}]$은 $S_A/I$와 미분 동형이고, 단순 미분환의 (4)의 (i)에 의해 단순 미분환이다. 이 환의 분수체는 $K$와 $F$의 성분을 포함하는 $E$의 부분체이므로 $E = K(F)$이다.

**4.** (i) $F_2g$도 $E_2$를 생성하는 기본해 행렬이다(피카르–베시오 확대의 (2)). 가정은 $I_{F_1} \subseteq I_{F_2g}$라는 것이고, (3)에 의해 $I_{F_1}$이 극대 미분 아이디얼이므로 $I_{F_1} = I_{F_2g}$이다. 따라서 $P(F_1)$을 $P(F_2g)$로 보내는 함수
$$
\begin{aligned}
&K[F_1, (\det F_1)^{-1}] \\
&\quad \to K[F_2g, (\det F_2g)^{-1}]
\end{aligned}
$$
가 정해지고 이것은 미분 동형사상이다. (3)에 의해 두 환의 분수체는 $E_1$과 $E_2$이므로 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (5)에 의해 환 동형사상 $\sigma : E_1 \to E_2$로 늘어난다. $\sigma(a') = \sigma(a)'$인 $a$ 전체는 $E_1$의 부분체이고(미분체의 준동형의 (1)의 (iv)) $K[F_1, (\det F_1)^{-1}]$을 포함하므로 $E_1$이다. $K$의 원소와 $F_1$의 성분에서의 값이 정해지면 $E_1 = K(F_1)$ 전체에서 정해지므로([[automorphism-group-of-extension|확대의 자기동형군]]의 (4)의 (ii)) $\sigma$는 하나뿐이다.

(ii) (2)를 $\mathfrak{m} = I_{F_1}$, $L = E_2$, $F = F_2$에 쓴다.

(iii) $\tau(F_1)' = \tau(AF_1) = A\tau(F_1)$이고 $\tau(F_1)$은 가역이므로 $E_2$ 안의 기본해 행렬이다. 피카르–베시오 확대의 (2)에 의해 $\tau(F_1) = F_2g$인 $g \in GL_n(C)$가 있고, $g = F_2^{-1}\tau(F_1)$이므로 하나뿐이다. $P \in I_{F_1}$이면 $P(F_2g) = \tau(P(F_1)) = 0$이다. (i)의 하나뿐이라는 것에 의해 $\tau = \sigma$이고 $\tau$는 미분 동형사상이다.
:::

## 예시와 반례

:::example[상수로 된 생성원 찾기]
$E = \mathbb{C}(z)$, $z' = 1$, $n = 1$이고 $X_{1,1}$을 $X$로 쓰고 $X' = 0$이라 합시다. $f = X^2 + zX - z - 1$이 미분 아이디얼 $J$에 속하면 $f' = X - 1 \in J$입니다. 실제로 $f = (X - 1)(X + 1 + z)$이므로 $f$는 상수 계수의 다항식 $X - 1$로 생성한 아이디얼에 속합니다. $J \cap \mathbb{C}[X, X^{-1}]$이 $J$를 생성한다는 (1)을 눈으로 볼 수 있습니다.
:::

:::example[제곱근의 관계 아이디얼]
$K = \mathbb{C}(z)$, $z' = 1$이고 $y' = \dfrac{1}{2z}y$를 생각합시다. $F = \begin{pmatrix} \sqrt{z} \end{pmatrix}$이면 $I_F$는 $X^2 - z$로 생성됩니다. $S_A$에서 $(X^2 - z)' = \dfrac{1}{z}X^2 - 1 = \dfrac{1}{z}(X^2 - z)$이므로 이것은 미분 아이디얼입니다. $g = c \in \mathbb{C}^{\times}$에 대하여 $c\sqrt{z}$가 같은 관계를 만족하는 것은 정확히 $c^2 = 1$일 때이고, (4)의 (i)의 동형은 $c = \pm 1$의 두 개입니다.
:::

:::counterexample[상수가 새로 생기는 확대에서의 관계]
$K = \mathbb{C}$에 값이 모두 $0$인 미분을 주고 $A = \begin{pmatrix} 0 \end{pmatrix}$이라 합시다. $L = \mathbb{C}(t)$에도 값이 모두 $0$인 미분을 주면 $F = \begin{pmatrix} t \end{pmatrix}$는 $F' = AF$를 만족하지만 $\operatorname{Const}(L) \ne \mathbb{C}$입니다. $t$는 $\mathbb{C}$ 위에서 초월적이므로 $I_F = \{0\}$이고, $S_A = \mathbb{C}[X, X^{-1}]$의 모든 아이디얼이 미분 아이디얼이므로 $I_F$는 극대 미분 아이디얼이 아닙니다. (3)에는 상수체에 대한 조건이 필요합니다.
:::

## 확인 질문

:::check[(3)의 증명에서 I 와 옮긴 아이디얼이 같다는 것을 왜 따로 증명해야 하는가?]
$I \subseteq \rho^{-1}(I)$만으로는 같다고 할 수 없습니다. 무한집합이 자기의 진부분집합과 같은 크기일 수 있듯이, 환의 동형사상이 아이디얼을 더 큰 것으로 옮길 수도 있기 때문입니다. 극대 조건이 그런 일을 막습니다.
:::

:::check[두 피카르–베시오 확대 사이의 동형은 하나뿐인가?]
하나뿐이라는 말은 아닙니다. $g$마다 많아야 하나이고, (i)의 조건을 만족하는 $g$가 여럿이면 동형도 여럿입니다.
:::
