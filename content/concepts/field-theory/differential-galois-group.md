---
title: 미분 갈루아 군
title_en: The Differential Galois Group
aliases: [선형 미분방정식의 갈루아 군, 피카르–베시오 군, differential Galois group, Picard-Vessiot group]
kind: theorem
field: field-theory
msc: ["12H05", "20G15"]
level: undergrad
summary: 피카르–베시오 확대의 미분 갈루아 군은 바닥 미분체의 원소를 고정하고 미분과 교환하는 자기동형 전체의 군이다. 기본해 행렬을 하나 고르면 이 군은 상수를 성분으로 하는 행렬군이 되고, 그 행렬군은 성분의 다항식으로 정해지는 자리스키 닫힌 부분군이다.
requires: [derivation-of-a-ring, differential-constants, differential-homomorphism, picard-vessiot-extension, existence-of-picard-vessiot-extensions, solution-ring-is-simple, coordinate-ring-of-invertible-matrices, automorphism-group-of-extension, algebraically-closed-field, wronskian-over-a-differential-field, closed-matrix-group, continuity-of-complex-operations, matrix-space-metric, group-isomorphism]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.4, p.11; σ(Z) = Zm_σ 의 문단, Definition 1.3.5, Proposition 1.3.6, p.12; Examples 1.3.7 의 1), p.12–13"
    checked: original
    note: "정의와 (1), (2)의 (i), (3)이다. 출처는 닫힌 부분군이라는 것을 차수를 제한한 다항식의 유한차원 공간이 보존되는 조건으로 보인다. 이 항목은 관계 아이디얼을 상수 계수의 다항식으로 생성되는 아이디얼로 옮겨서 보이고, 같은 계산에서 (2)의 (ii)를 얻는다. 예시 '제곱근의 군'은 출처의 1) Case 1 에서 α = 1/2 인 경우이다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, Corollary 2.11, pp.8–9; Corollary 2.12, p.9"
    checked: original
    note: "출처는 해가 생성하는 환의 자기동형의 군을 군 스킴으로 나타낸다. 이 항목은 상수체가 대수적으로 닫힌 경우에 점의 집합만 다룬다."
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "1.1절 Picard-Vessiot theory, Definition 2, Theorem 1, p.4–5"
    checked: original
    note: "출처는 ℂ(x) 위의 이계 방정식에서 군을 정의하고, GL(2, ℂ) 의 대수적 부분군이라는 것과 ξ″ = rξ 의 군이 SL(2, ℂ) 에 포함된다는 것을 증명 없이 적는다. 뒤엣것이 (5)와 예시 '행렬식이 상수인 경우'이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 $a'$은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 미분 동형사상은 [[differential-homomorphism|미분체의 준동형]], 피카르–베시오 확대와 그것을 생성하는 기본해 행렬은 [[picard-vessiot-extension|피카르–베시오 확대]]의 것이다. $S_A$는 [[existence-of-picard-vessiot-extensions|피카르–베시오 확대의 존재]], 관계 아이디얼 $I_F$는 [[solution-ring-is-simple|해가 생성하는 환과 피카르–베시오 확대의 유일성]], $E[X, D^{-1}]$과 $I_FE$, 자리스키 닫힌 부분군은 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 것이다. $\operatorname{Aut}(E/K)$는 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다.

$n$은 자연수, $K$는 표수가 $0$인 미분체, $C = \operatorname{Const}(K)$는 [[algebraically-closed-field|대수적으로 닫힌 체]], $A \in M_{n \times n}(K)$이고, $E$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대, $F$는 $E$를 생성하는 기본해 행렬이다.

**미분 갈루아 군.** $K$의 모든 원소를 고정하는 미분 동형사상 $E \to E$ 전체의 집합을 $\operatorname{Aut}^{\delta}(E/K)$로 쓴다. 이것은 $\operatorname{Aut}(E/K)$의 부분군이고, $E$의 $K$ 위의 **미분 갈루아 군**(differential Galois group)이라 한다.

**행렬로 나타내기.**
$$
\begin{aligned}
&\Gamma_F = \{g \in GL_n(C) : \\
&\quad \text{모든 } P \in I_F \text{에서 } P(Fg) = 0\}
\end{aligned}
$$
으로 쓴다.

다음이 성립한다.

1. (행렬군과의 동형) $\Gamma_F$는 $GL_n(C)$의 부분군이고, $\sigma$를 $F^{-1}\sigma(F)$로 보내는 함수 $\operatorname{Aut}^{\delta}(E/K) \to \Gamma_F$는 [[group-isomorphism|군의 동형사상]]이다. 곧 $g \in \Gamma_F$마다 $\sigma_g(F) = Fg$인 $\sigma_g \in \operatorname{Aut}^{\delta}(E/K)$가 정확히 하나 있고 $\sigma_g\sigma_h = \sigma_{gh}$이다.
2. (방정식으로 정해진다)
   - (i) $\Gamma_F$는 $GL_n(C)$의 자리스키 닫힌 부분군이다.
   - (ii) $Q \in E[X, D^{-1}]$이라 하자. 모든 $g \in \Gamma_F$에서 $Q(Fg) = 0$인 것은 정확히 $Q^m \in I_FE$인 정수 $m \ge 1$이 있을 때이다.
3. (기본해 행렬을 바꾸면) $h \in GL_n(C)$이면 $\Gamma_{Fh} = h^{-1}\Gamma_Fh$이다.
4. (복소수의 경우) $C = \mathbb{C}$이면 $\Gamma_F$는 $\mathbb{C}$ 위의 [[closed-matrix-group|닫힌 행렬군]]이다.
5. (행렬식) $g \in \Gamma_F$이면 $\sigma_g(\det F) = \det g \cdot \det F$이다. $a_{1,1} + \cdots + a_{n,n} = 0$이면 $\det F \in C$이고, 모든 $g \in \Gamma_F$에서 $\det g = 1$이다.
:::

:::english
Let $n$ be a natural number, $K$ a differential field of characteristic $0$ whose field of constants $C = \operatorname{Const}(K)$ is algebraically closed, $A \in M_{n \times n}(K)$, $E$ a Picard–Vessiot extension of $K$ for $Y' = AY$, and $F$ a fundamental solution matrix generating $E$.

**The differential Galois group.** $\operatorname{Aut}^{\delta}(E/K)$ denotes the set of all differential isomorphisms $E \to E$ fixing every element of $K$. It is a subgroup of $\operatorname{Aut}(E/K)$ and is called the **differential Galois group** of $E$ over $K$.

**As matrices.** Write
$$
\begin{aligned}
&\Gamma_F = \{g \in GL_n(C) : \\
&\quad P(Fg) = 0 \text{ for all } P \in I_F\}.
\end{aligned}
$$

The following hold.

1. (Isomorphism with a matrix group) $\Gamma_F$ is a subgroup of $GL_n(C)$, and the function $\operatorname{Aut}^{\delta}(E/K) \to \Gamma_F$ sending $\sigma$ to $F^{-1}\sigma(F)$ is a group isomorphism. That is, for each $g \in \Gamma_F$ there is exactly one $\sigma_g \in \operatorname{Aut}^{\delta}(E/K)$ with $\sigma_g(F) = Fg$, and $\sigma_g\sigma_h = \sigma_{gh}$.
2. (Defined by equations)
   - (i) $\Gamma_F$ is a Zariski closed subgroup of $GL_n(C)$.
   - (ii) Let $Q \in E[X, D^{-1}]$. Then $Q(Fg) = 0$ for all $g \in \Gamma_F$ if and only if $Q^m \in I_FE$ for some integer $m \ge 1$.
3. (Changing the fundamental matrix) If $h \in GL_n(C)$ then $\Gamma_{Fh} = h^{-1}\Gamma_Fh$.
4. (The complex case) If $C = \mathbb{C}$, then $\Gamma_F$ is a closed matrix group over $\mathbb{C}$.
5. (Determinant) If $g \in \Gamma_F$ then $\sigma_g(\det F) = \det g \cdot \det F$. If $a_{1,1} + \cdots + a_{n,n} = 0$, then $\det F \in C$ and $\det g = 1$ for all $g \in \Gamma_F$.
:::

## 직관

다항식의 갈루아 군은 근을 근으로 옮기면서 근 사이의 관계를 모두 지키는 치환의 군입니다. 근이 유한 개이므로 군도 유한합니다. 선형 미분방정식에서는 해 전체가 $C$ 위의 $n$차원 벡터공간이므로, 치환 대신 가역인 상수행렬이 해를 해로 옮깁니다. 미분 갈루아 군은 그 가운데 해와 해의 도함수 사이의 관계를 모두 지키는 것만 모은 것입니다.

조각가가 돌에서 관계를 어기는 부분을 깎아 내면 남는 모양이 $\Gamma_F$입니다. 관계가 없으면 $GL_n(C)$ 전체가 남고, 관계가 많을수록 작은 군이 남습니다. 깎는 도구가 다항식이므로 남은 모양도 다항식의 영점으로 정해집니다. 이것이 (2)의 (i)입니다.

그런데 관계 $P(Fg) = 0$의 계수는 $E$의 원소입니다. 이것을 상수 계수의 조건으로 바꿀 수 있는 까닭은 [[solution-ring-is-simple|해가 생성하는 환]]의 (1)이 말하는 것, 곧 움직이지 않는 좌표에서 미분 아이디얼은 상수 계수의 원소로 생성된다는 것입니다.

## 증명

:::idea
(1)은 유일성 정리를 두 확대가 같은 경우에 쓴 것이다. (2)는 $X$에 $FX$를 대입해 $I_FE$를 $X' = O$인 환의 미분 아이디얼로 옮기고, 상수 계수의 생성원을 얻은 뒤 영점정리를 쓴다.
:::

:::hint
$E[X, D^{-1}]$에 $X_{i,j}' = 0$인 미분을 주면 $P(FX)$($P \in I_F$)들이 생성하는 아이디얼은 왜 미분 아이디얼인가요?
:::

:::proof
$\operatorname{Aut}^{\delta}(E/K)$는 항등함수를 원소로 갖고, 미분 동형사상의 합성과 역함수는 미분 동형사상이므로 $\operatorname{Aut}(E/K)$의 부분군이다.

**1.** 해가 생성하는 환과 피카르–베시오 확대의 유일성의 (4)를 $E_1 = E_2 = E$, $F_1 = F_2 = F$에 쓴다. (iii)에 의해 $\sigma \in \operatorname{Aut}^{\delta}(E/K)$마다 $\sigma(F) = Fg$인 $g \in GL_n(C)$가 정확히 하나 있고 $g \in \Gamma_F$이다. (i)에 의해 $g \in \Gamma_F$마다 $\sigma(F) = Fg$인 $\sigma$가 정확히 하나 있다. 따라서 함수는 전단사이다. $\sigma(F) = Fg$, $\tau(F) = Fh$이면 $h$의 성분은 $C \subseteq K$에 있으므로
$$
(\sigma\tau)(F) = \sigma(Fh) = \sigma(F)h = Fgh
$$
이다. 따라서 $\Gamma_F$는 곱에 닫혀 있고, 같은 식을 $\tau = \sigma^{-1}$에 쓰면 역행렬에도 닫혀 있으며, 함수는 동형사상이다.

**2.** $E[X, D^{-1}]$에 $E$의 미분을 늘이고 $X' = AX$인 미분을 준 것을 $S$, $X' = O$인 미분을 준 것을 $S_0$이라 하자(피카르–베시오 확대의 존재의 (1)). $P$를 $P(FX)$로 보내는 함수 $\lambda : S \to S_0$은 환 동형사상이고(가역행렬의 좌표환의 (3)), $S_0$에서 $(FX)' = F'X = AFX$이므로 미분체의 준동형의 (1)의 (iv)에 의해 미분 동형사상이다. $I_F$는 $S_A$의 미분 아이디얼이므로(피카르–베시오 확대의 존재의 (2)) $I_FE$는 $S$의 미분 아이디얼이고, $J = \lambda(I_FE)$는 $S_0$의 미분 아이디얼이다. $J_0 = J \cap C[X, D^{-1}]$로 두면 해가 생성하는 환과 피카르–베시오 확대의 유일성의 (1)에 의해 $J = J_0E$이다.

(i) $g \in GL_n(C)$라 하자. $J$는 $P(FX)$($P \in I_F$)들로 생성되므로, $g \in \Gamma_F$인 것은 정확히 $J$의 모든 원소가 $g$에서 $0$일 때이다. $J$는 $J_0$으로도 생성되므로, 이것은 정확히 $g \in \mathbf{Z}_{GL}(J_0)$일 때이다. 곧
$$
\Gamma_F = \mathbf{Z}_{GL}(J_0)
$$
이다.

(ii) $Q^m \in I_FE$이면 $g \in \Gamma_F$에서 $Q(Fg)^m = 0$이므로 $Q(Fg) = 0$이다. 거꾸로 모든 $g \in \Gamma_F$에서 $Q(Fg) = 0$이라 하고 $R = \lambda(Q)$라 하자. 가역행렬의 좌표환의 (2)의 (i)에 의해, $C$ 위에서 일차독립인 $e_1, \dots, e_r \in E$와 $R_1, \dots, R_r \in C[X, D^{-1}]$이 있어 $R = \sum_{i=1}^{r} e_iR_i$이다. $g \in \Gamma_F$이면 $0 = R(g) = \sum_{i=1}^{r} e_iR_i(g)$이고 $R_i(g) \in C$이므로 모든 $R_i(g) = 0$이다. $\Gamma_F = \mathbf{Z}_{GL}(J_0)$이므로 가역행렬의 좌표환의 (6)에 의해 $i$마다 $R_i^{m_i} \in J_0$인 정수 $m_i \ge 1$이 있다. $m = m_1 + \cdots + m_r + 1$로 두면, $R^m$을 전개한 각 항은 어떤 $i$에서 $R_i^{m_i}$를 인수로 가지므로 $R^m \in J_0E = J$이다. $\lambda^{-1}$로 옮기면 $Q^m \in I_FE$이다.

**3.** $Fh$도 $E$를 생성하는 기본해 행렬이다(피카르–베시오 확대의 (2)). $\sigma(F) = Fg$이면 $\sigma(Fh) = Fgh = (Fh)(h^{-1}gh)$이다. (1)을 $F$와 $Fh$에 쓴다.

**4.** 가역행렬의 좌표환의 (5)의 (i)에 의해, 유한 개의 다항식 $f_1, \dots, f_r \in \mathbb{C}[X]$가 있어 $\Gamma_F$는 $GL_n(\mathbb{C})$와 $T = \{B \in M_{n \times n}(\mathbb{C}) : f_1(B) = \cdots = f_r(B) = 0\}$의 교집합이다. 행렬의 각 성분은 행렬의 연속함수이고([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)), 연속함수의 합과 곱은 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)) $B$를 $f_l(B)$로 보내는 함수는 연속이다. $T$는 닫힌집합 $\{0\}$의 역상의 교집합이므로 닫힌집합이고, 닫힌 행렬군의 (1)의 (나)에 의해 $\Gamma_F$는 닫힌 행렬군이다.

**5.** $\sigma_g(\det F) = \det(\sigma_g(F)) = \det(Fg) = \det F \cdot \det g$이다. 대각 성분의 합이 $0$이면 [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (2)의 (ii)에 의해 $(\det F)' = 0$이므로 $\det F \in \operatorname{Const}(E) = C$이다. $\sigma_g$는 $C$의 원소를 고정하고 $\det F \ne 0$이므로 $\det g = 1$이다.
:::

## 예시와 반례

:::example[제곱근의 군]
$K = \mathbb{C}(z)$, $z' = 1$, $y' = \dfrac{1}{2z}y$, $F = \begin{pmatrix} \sqrt{z} \end{pmatrix}$라 합시다. $I_F$는 $X^2 - z$로 생성되고, $g = c$가 $\Gamma_F$에 속하는 것은 정확히 $c^2z - z = 0$, 곧 $c = \pm 1$일 때입니다. $X$에 $\sqrt{z}X$를 대입하면 $X^2 - z$가 $z(X^2 - 1)$이 되고, 상수 계수의 다항식 $X^2 - 1$이 군을 정합니다.
:::

:::example[행렬식이 상수인 경우]
$y'' = ay$($a \in K$)를 $A = \begin{pmatrix} 0 & 1 \\ a & 0 \end{pmatrix}$로 옮기면 대각 성분의 합이 $0$입니다. 따라서 (5)에 의해 이 방정식의 $\Gamma_F$의 원소는 모두 행렬식이 $1$입니다.
:::

:::counterexample[미분과 교환하지 않는 자기동형]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y)$, $y' = y$이며 $y$가 $K$ 위에서 초월적이고 $\operatorname{Const}(E) = \mathbb{C}$라 합시다. $K$를 고정하고 $y$를 $y + 1$로 보내는 $\operatorname{Aut}(E/K)$의 원소 $\sigma$는 $\sigma(y') = y + 1$, $\sigma(y)' = y$이므로 $\operatorname{Aut}^{\delta}(E/K)$에 속하지 않습니다. $y$를 $zy$로 보내는 것도 $(zy)' = y + zy$이므로 속하지 않습니다.
:::

## 확인 질문

:::check[E = K 이면 미분 갈루아 군은 무엇인가?]
$K$의 원소를 모두 고정해야 하므로 항등함수 하나뿐입니다. 이때 $F$의 성분은 $K$에 있고, $X_{i,j} - F_{i,j}$가 $I_F$에 속하므로 $\Gamma_F = \{I_n\}$입니다.
:::

:::check[(2)의 (ii)에서 Q 자신이 아니라 거듭제곱을 말한 까닭은 무엇인가?]
영점정리는 영점에서 $0$이 되는 다항식의 어떤 거듭제곱이 아이디얼에 속한다는 것까지 줍니다. 이 항목과 이것을 쓰는 논증에는 거듭제곱이면 충분합니다. $Q$의 거듭제곱에 값을 대입해 $0$이 되면 체에서는 $Q$의 값도 $0$이기 때문입니다.
:::
