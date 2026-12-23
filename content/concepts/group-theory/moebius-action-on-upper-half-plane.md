---
title: 상반평면 위의 SL₂(ℤ) 의 작용
title_en: The Action of SL₂(ℤ) on the Upper Half-Plane
aliases: [일차분수변환, 뫼비우스 변환, linear fractional transformation, Möbius transformation, action by fractional linear transformations]
kind: theorem
field: group-theory
msc: ["20", "11", "30"]
level: undergrad
summary: "행렬식이 1 인 2 × 2 정수 행렬은 z 를 (az + b)/(cz + d) 로 보내는 식으로 상반평면에 작용한다. 허수부는 |cz + d|² 으로 나누어지고, 각 원소가 주는 함수는 도함수가 (cz + d)⁻² 인 정칙함수이자 상반평면에서 상반평면으로의 위상동형사상이다."
requires: [upper-half-plane, two-generators-of-sl2z, modular-group-is-a-free-product, matrix-product, determinant-over-a-commutative-ring, group-action, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, complex-derivative, complex-derivative-rules, homeomorphism, subspace-and-continuity, metric-subspace-topology]
proof: full
sources:
  - ref: stein-modular-forms
    loc: "1.1절, 식 (1.1.1), p.1; 식 (1.1.2)의 앞뒤, p.2; 1.6절 Exercise 1.1, p.11; Solutions to Selected Exercises (1), p.191"
    checked: original
    note: "출처는 SL₂(ℝ) 의 작용으로 적고, 도함수가 (cz + d)⁻² 이라는 것과 S, T 가 주는 두 함수를 증명 없이 적는다. (2)의 식은 출처의 이 자리에 없고, Exercise 1.1 의 풀이는 변환이 실수축을 지키므로 위아래 반평면을 각각 지키거나 서로 맞바꾼다고 한 다음, i 에서의 값의 허수부가 양수라는 것을 계산해 앞의 경우라고 한다."
  - ref: cohen-introduction-modular-forms
    loc: "3.1절, p.9–10; 3.2절, Proposition 3.8, p.13; 3.5절 Obtaining Modular Forms by Averaging, p.18"
    checked: original
    note: "(2)의 식 Im(γz) = Im z/|cz + d|² 이 증명 없이 있다. 출처는 SL₂(ℤ) 를 'the modular group' 이라 부르면서, 제대로 말하면 이 이름은 변환들의 군의 것이어야 한다고 밝힌다. Remarks 3.2 의 2 는 (−γ)(τ) = γ(τ) 를 쓴다. Proposition 3.8 은 T 와 S 가 주는 두 함수 τ + 1 과 −1/τ 를 적고((8)), 3.5절은 도함수가 (cτ + d)⁻² 이라는 것을 적는다((6))."
  - ref: rose-introduction-modular-forms
    loc: "1.2절과 Remark 1, p.1–2"
    checked: original
    note: "출처는 같은 식을 {I₂, −I₂} 로 나눈 군 PSL₂(ℤ) 의 작용으로 적는다. (5)의 첫 문장이 두 말을 잇는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/Analysis/Complex/UpperHalfPlane/MoebiusAction.lean:43 (linear_ne_zero_of_im), 75 (denom_cocycle), 84 (moebius_im), 283 (SLAction), 303 (modular_S_smul), 307 (modular_T_zpow_smul), 414 (SL_neg_smul), 419 (im_smul_eq_div_normSq)"
    checked: original
    note: "(1)–(5)와 (8)의 등식들이 이 줄들에 있다. 출처는 행렬식이 0 이 아닌 실행렬까지 다루고, 이 항목은 SL₂(ℤ) 만 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 행렬 $S$, $T$와 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 것이다. 군의 작용은 [[group-action|군의 작용]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이고, $\mathfrak{H}$에는 $\mathbb{C}$의 거리와 위상의 부분공간 거리와 부분공간 위상을 준다. 정수는 복소수 자리에 오면 [[complex-field]]의 약속대로 읽는다.

$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에 대하여, 아래 (1)에 의해 $0$이 아닌 $cz + d$로 나누어
$$
\gamma \cdot z = \frac{az + b}{cz + d}
$$
로 정한다. 괄호 없이 $\gamma z$로도 쓰고, $A \subseteq \mathfrak{H}$이면 $\gamma A = \{\gamma \cdot z : z \in A\}$로 쓴다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이고 $n$은 정수이다.

1. (분모) $c$, $d$가 실수이고 둘 다 $0$은 아니면 $cz + d \ne 0$이다. 특히 $\gamma \in SL_2(\mathbb{Z})$의 아랫줄 $(c, d)$에서 $cz + d \ne 0$이다.
2. (허수부) $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면
   $$
   \operatorname{Im}(\gamma \cdot z) = \frac{\operatorname{Im} z}{|cz + d|^2}
   $$
   이다. 특히 $\gamma \cdot z \in \mathfrak{H}$이다.
3. (작용) $(\gamma, z)$에서의 값이 $\gamma \cdot z$인 함수 $SL_2(\mathbb{Z}) \times \mathfrak{H} \to \mathfrak{H}$는 군 $SL_2(\mathbb{Z})$의 $\mathfrak{H}$ 위의 작용이다.
4. (분모의 곱셈 규칙) $\gamma$, $\delta \in SL_2(\mathbb{Z})$의 아랫줄이 각각 $(c, d)$, $(c_1, d_1)$이고 $\gamma\delta$의 아랫줄이 $(c_2, d_2)$이면
   $$
   \begin{aligned}
   &c_2z + d_2 \\
   &\quad = \bigl(c(\delta \cdot z) + d\bigr)(c_1z + d_1)
   \end{aligned}
   $$
   이다.
5. (같은 함수를 주는 원소) 모든 $z$에서 $(-\gamma) \cdot z = \gamma \cdot z$이다. $\gamma \in SL_2(\mathbb{Z})$가 $\gamma \cdot i = i$이고 $\gamma \cdot 2i = 2i$이면 $\gamma$는 $I_2$이거나 $-I_2$이다. 따라서 모든 $z \in \mathfrak{H}$에서 $\gamma \cdot z = z$인 $\gamma$는 $I_2$와 $-I_2$뿐이다.
6. (정칙) $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면, $z$에서의 값이 $\gamma \cdot z$인 함수 $\mathfrak{H} \to \mathbb{C}$는 정칙함수이고 $z$에서의 미분계수는 $\dfrac{1}{(cz + d)^2}$이다. 이 미분계수는 $0$이 아니다.
7. (위상동형사상) $\gamma \in SL_2(\mathbb{Z})$이면 $z$에서의 값이 $\gamma \cdot z$인 함수 $\mathfrak{H} \to \mathfrak{H}$는 위상동형사상이고, 그 역함수는 $z$에서의 값이 $\gamma^{-1} \cdot z$인 함수이다. $A \subseteq \mathfrak{H}$가 $\mathbb{C}$의 열린집합이면 $\gamma A$도 $\mathbb{C}$의 열린집합이다.
8. (두 생성원) $S \cdot z = -1/z$이고 $T^n \cdot z = z + n$이다. 특히 $T \cdot z = z + 1$이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, and the matrices $S$, $T$ and bottom rows are those of the entries on the upper half-plane, on the modular group as a free product, and on the matrices $S$ and $T$ of $SL_2(\mathbb{Z})$. Group actions, holomorphic functions and derivatives, and homeomorphisms are those of the entries on group actions, the complex derivative and homeomorphisms; $\mathfrak{H}$ carries the subspace metric and the subspace topology from $\mathbb{C}$. Integers in the place of complex numbers are read by the convention of the entry on the field of complex numbers.

For $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$ and $z \in \mathfrak{H}$ put, dividing by $cz + d$, which is not $0$ by (1) below,
$$
\gamma \cdot z = \frac{az + b}{cz + d}.
$$
We also write $\gamma z$, and $\gamma A = \{\gamma \cdot z : z \in A\}$ for $A \subseteq \mathfrak{H}$.

The following hold. Below, $z \in \mathfrak{H}$ and $n$ is an integer.

1. (Denominators) If $c$, $d$ are real numbers, not both $0$, then $cz + d \ne 0$. In particular $cz + d \ne 0$ for the bottom row $(c, d)$ of any $\gamma \in SL_2(\mathbb{Z})$.
2. (Imaginary parts) If $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, then
   $$
   \operatorname{Im}(\gamma \cdot z) = \frac{\operatorname{Im} z}{|cz + d|^2}.
   $$
   In particular $\gamma \cdot z \in \mathfrak{H}$.
3. (Action) The function $SL_2(\mathbb{Z}) \times \mathfrak{H} \to \mathfrak{H}$ whose value at $(\gamma, z)$ is $\gamma \cdot z$ is an action of the group $SL_2(\mathbb{Z})$ on $\mathfrak{H}$.
4. (Multiplication rule for denominators) If $\gamma$, $\delta \in SL_2(\mathbb{Z})$ have bottom rows $(c, d)$, $(c_1, d_1)$ and $\gamma\delta$ has bottom row $(c_2, d_2)$, then
   $$
   \begin{aligned}
   &c_2z + d_2 \\
   &\quad = \bigl(c(\delta \cdot z) + d\bigr)(c_1z + d_1).
   \end{aligned}
   $$
5. (Elements giving the same function) $(-\gamma) \cdot z = \gamma \cdot z$ for every $z$. If $\gamma \in SL_2(\mathbb{Z})$ satisfies $\gamma \cdot i = i$ and $\gamma \cdot 2i = 2i$, then $\gamma$ is $I_2$ or $-I_2$. Hence the only $\gamma$ with $\gamma \cdot z = z$ for all $z \in \mathfrak{H}$ are $I_2$ and $-I_2$.
6. (Holomorphy) If $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, the function $\mathfrak{H} \to \mathbb{C}$ whose value at $z$ is $\gamma \cdot z$ is holomorphic, and its derivative at $z$ is $\dfrac{1}{(cz + d)^2}$. This derivative is not $0$.
7. (Homeomorphisms) If $\gamma \in SL_2(\mathbb{Z})$, the function $\mathfrak{H} \to \mathfrak{H}$ whose value at $z$ is $\gamma \cdot z$ is a homeomorphism, and its inverse is the function whose value at $z$ is $\gamma^{-1} \cdot z$. If $A \subseteq \mathfrak{H}$ is an open set of $\mathbb{C}$, then so is $\gamma A$.
8. (The two generators) $S \cdot z = -1/z$ and $T^n \cdot z = z + n$. In particular $T \cdot z = z + 1$.
:::

## 직관

$\mathfrak{H}$의 점 $z$를 $2$차원 벡터 $(z, 1)$로 보고 행렬 $\gamma$를 곱하면 $(az + b,\ cz + d)$가 됩니다. 둘째 성분이 다시 $1$이 되도록 $cz + d$로 나눈 것이 $\gamma \cdot z$입니다. 행렬의 곱의 결합법칙이 작용의 조건으로, 나눈 수 $cz + d$가 곱해지는 규칙이 (4)로 나타납니다.

(2)에서 허수부가 어떻게 바뀌는지는 아랫줄 $(c, d)$만으로 정해집니다. $|cz + d|$가 $1$보다 작으면 허수부가 커지고, $1$보다 크면 작아집니다. $ad - bc = 1$은 (2)의 분자에 $\operatorname{Im} z$가 정확히 한 번 나오게 하는 데 쓰입니다.

$|cz + d|$는 $z$ 가까이의 길이가 바뀌는 배율도 정합니다. (6)에 의해 $z$ 가까이의 작은 원판은 반지름이 대략 $|cz + d|^{-2}$배인 모양으로 옮겨집니다. 허수부가 바뀌는 배율과 같은 수입니다.

## 증명

:::idea
$az + b$에 $cz + d$의 켤레를 곱해 허수부를 구한다. 행렬의 곱을 $\delta \cdot z$의 분자와 분모에 차례로 적용하면 작용의 조건과 분모의 곱셈 규칙이 함께 나온다.
:::

:::hint
$cz + d$의 허수부는 무엇인가?
:::

:::hint
$a_1z + b_1$을 $\delta \cdot z$와 $c_1z + d_1$로 나타내 보라. 여기서 $a_1$, $b_1$, $c_1$, $d_1$은 $\delta$의 성분이다.
:::

:::proof
**1의 증명.** $cz + d = 0$이라 하자. 허수부는 $c \operatorname{Im} z = 0$이고 $\operatorname{Im} z > 0$이므로 $c = 0$이다. 그러면 $d = 0$이어서 가정에 어긋난다. $\gamma \in SL_2(\mathbb{Z})$이면 $ad - bc = 1$이므로 $c$, $d$는 둘 다 $0$은 아니다.

**2의 증명.** $w = cz + d$라 하자. $a$, $b$, $c$, $d$는 실수이므로 $\overline{w} = c\overline{z} + d$이고
$$
\begin{aligned}
(az + b)\overline{w} &= ac|z|^2 + bd \\
&\qquad + adz + bc\overline{z}
\end{aligned}
$$
이다. $\operatorname{Im} \overline{z} = -\operatorname{Im} z$이므로 이 수의 허수부는 $(ad - bc)\operatorname{Im} z = \operatorname{Im} z$이다. [[modulus-of-complex-number]]의 (4)에 의해 $\gamma \cdot z = (az + b)\overline{w}/|w|^2$이므로 등식이 성립한다. (1)에 의해 $|w|^2 > 0$이므로 허수부는 양수이다.

**4의 증명.** $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, $\delta = \begin{pmatrix} a_1 & b_1 \\ c_1 & d_1 \end{pmatrix}$이라 하자. [[matrix-product|행렬의 곱]]의 (2)에 의해 $\gamma\delta$의 아랫줄은 $c_2 = ca_1 + dc_1$, $d_2 = cb_1 + dd_1$이다. 따라서
$$
\begin{aligned}
c_2z + d_2 &= c(a_1z + b_1) \\
&\qquad + d(c_1z + d_1)
\end{aligned}
$$
이고, $a_1z + b_1 = (\delta \cdot z)(c_1z + d_1)$이므로 등식을 얻는다.

**3의 증명.** (2)에 의해 값은 $\mathfrak{H}$의 원소이다. $I_2 \cdot z = z/1 = z$이다. (4)의 기호에서 $\gamma\delta$의 윗줄은 $a_2 = aa_1 + bc_1$, $b_2 = ab_1 + bd_1$이므로, (4)의 증명과 같은 계산으로
$$
\begin{aligned}
&a_2z + b_2 \\
&\quad = \bigl(a(\delta \cdot z) + b\bigr)(c_1z + d_1)
\end{aligned}
$$
이다. 이것을 (4)의 등식으로 나누면 $(\gamma\delta) \cdot z = \gamma \cdot (\delta \cdot z)$이다. [[group-action|군의 작용]]의 조건 (i), (ii)가 모두 성립한다.

**5의 증명.** $\gamma$의 성분의 부호를 모두 바꾸면 분자와 분모에 함께 $-1$이 곱해지므로 값은 같다. $\gamma \cdot i = i$이면 $ai + b = i(ci + d) = -c + di$이므로 $a = d$이고 $b = -c$이다. $\gamma \cdot 2i = 2i$이면 $2ai + b = 2i(2ci + d) = -4c + 2di$이므로 $b = -4c$이다. 따라서 $-c = -4c$에서 $c = 0$, $b = 0$이고, $ad = a^2 = 1$이므로 $a = d = 1$이거나 $a = d = -1$이다. $I_2$와 $-I_2$는 실제로 모든 점을 그대로 둔다.

**6의 증명.** $\mathfrak{H}$는 $\mathbb{C}$의 열린집합이고, $z$에서의 값이 $az + b$, $cz + d$인 두 함수 $\mathfrak{H} \to \mathbb{C}$는 [[complex-derivative|복소 미분]]의 (5)에 의해 미분계수가 $a$, $c$인 정칙함수이다. (1)에 의해 뒤의 함수는 $0$을 값으로 갖지 않으므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 몫은 정칙이고 미분계수는
$$
\begin{aligned}
&\frac{a(cz + d) - (az + b)c}{(cz + d)^2} \\
&\quad = \frac{ad - bc}{(cz + d)^2} = \frac{1}{(cz + d)^2}
\end{aligned}
$$
이다.

**7의 증명.** $\theta_\gamma : \mathfrak{H} \to \mathfrak{H}$를 $z$에서의 값이 $\gamma \cdot z$인 함수라 하자. (3)에 의해 $\theta_\gamma \circ \theta_{\gamma^{-1}}$과 $\theta_{\gamma^{-1}} \circ \theta_\gamma$는 $\mathfrak{H}$의 항등함수이다. (6)과 복소 미분의 (3)에 의해 두 함수는 $\mathbb{C}$로의 함수로 보아 연속이고, [[subspace-and-continuity]]의 (3)의 (i)에 의해 $\mathfrak{H}$로의 함수로 보아도 연속이다. [[homeomorphism|위상동형사상]]의 (5)에 의해 $\theta_\gamma$는 위상동형사상이고 역함수는 $\theta_{\gamma^{-1}}$이다.

$A \subseteq \mathfrak{H}$가 $\mathbb{C}$의 열린집합이면 $A = A \cap \mathfrak{H}$는 $\mathfrak{H}$에서 열린집합이므로, 위상동형사상의 (2)의 (i)에 의해 $\gamma A$는 $\mathfrak{H}$에서 열린집합이다. 곧 $\gamma A = U \cap \mathfrak{H}$인 $\mathbb{C}$의 열린집합 $U$가 있다([[metric-subspace-topology]]의 (1)). $\mathfrak{H}$도 열린집합이므로 $\gamma A$는 $\mathbb{C}$의 열린집합이다.

**8의 증명.** $S \cdot z = (0z - 1)/(z + 0) = -1/z$이고, [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (1)에 의해 $T^n \cdot z = (z + n)/(0z + 1) = z + n$이다.
:::

## 예시와 반례

:::example[$\gamma = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$로 $i$를 옮기기]
$\gamma \cdot i = \dfrac{2i + 1}{5i + 3} = \dfrac{(1 + 2i)(3 - 5i)}{34} = \dfrac{13 + i}{34}$입니다. 허수부 $1/34$은 $\operatorname{Im} i/|5i + 3|^2 = 1/(25 + 9)$과 같습니다. $i$에서의 미분계수는 $\dfrac{1}{(3 + 5i)^2} = \dfrac{1}{-16 + 30i}$이고 그 절댓값은 $1/34$입니다.
:::

:::example[$ST$와 $TS$는 다른 함수를 준다]
$(ST) \cdot z = S \cdot (z + 1) = -\dfrac{1}{z + 1}$이고 $(TS) \cdot z = T \cdot (-1/z) = 1 - \dfrac{1}{z}$입니다. $z = i$에서 앞의 값은 $\dfrac{-1 + i}{2}$, 뒤의 값은 $1 + i$입니다. (3)의 $(\gamma\delta) \cdot z$에서는 오른쪽의 $\delta$가 먼저 $z$를 옮깁니다.
:::

:::counterexample[행렬식이 $-1$인 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$]
같은 식으로 $z$를 $1/z$로 보내면 $\operatorname{Im}(1/z) = -\operatorname{Im} z/|z|^2 < 0$이므로 $\mathfrak{H}$의 점이 $\mathfrak{H}$ 밖으로 나갑니다. (2)의 증명에서 허수부에 곱해진 $ad - bc$가 $-1$이기 때문입니다.
:::

## 확인 질문

:::check[$z \in \mathfrak{H}$이고 $\gamma \cdot z = z$이면 $\gamma$는 $I_2$이거나 $-I_2$인가?]
아닙니다. $S \cdot i = -1/i = i$이지만 $S$는 $I_2$도 $-I_2$도 아닙니다. (5)는 $i$와 $2i$를 둘 다 그대로 두는 원소에 대한 말입니다. 실제로 $S \cdot 2i = i/2 \ne 2i$입니다.
:::

:::check[$\gamma$의 아랫줄이 $(0, 1)$이나 $(0, -1)$이면 (2)와 (6)은 무엇을 말하는가?]
$|cz + d| = 1$이고 $(cz + d)^2 = 1$이므로 허수부는 그대로이고 미분계수는 $1$입니다. 이런 $\gamma$는 $T^n$이거나 $-T^n$이고, $z$를 $z + n$으로 보내는 평행이동을 줍니다.
:::
