---
title: 선형사상의 복소 극화 항등식
title_en: Complex Polarization Identity for Linear Maps
aliases: [복소 극화 항등식, 사상의 극화 항등식, 이차형식으로 사상 정하기, polarization identity for operators, complex polarization identity]
kind: proposition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간 V 위의 ℂ-선형사상 T 에 대하여 4⟨Tx, y⟩ 는 네 값 ⟨T(x + αy), x + αy⟩ (α = 1, −1, i, −i) 에 α 를 곱해 더한 것이다. 따라서 모든 x 에서 ⟨Tx, x⟩ = 0 이면 모든 x 에서 Tx = 0 이고, 모든 x 에서 ⟨Sx, x⟩ = ⟨Tx, x⟩ 이면 S = T 이다. 실내적공간에서는 ℝ² 의 90도 회전처럼 이것이 거짓이다.
requires: [function, real-number-arithmetic, real-function-space, ring, ring-basic-properties, field, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, linear-maps-over-a-field, complex-inner-product-space, standard-complex-inner-product, vector-space, linear-map, standard-basis, inner-product-space, standard-inner-product]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 6절 연습문제 6.3, p.150; 7장 1절, 1.3 Quadratic forms on Cn 의 Lemma 1.1, Lemma 1.2, p.199; 7장 1절 연습문제 1.4, p.200; 1장 3.1절 Examples 의 Rotation 의 예, pp.12–13
    checked: original
    note: "(1)은 출처 7장 Lemma 1.2 의 1(p.199, PDF 그림으로 확인) (Ax, y) = (1/4) Σ_{α∈ℂ: α⁴=1} α(A(x + αy), x + αy) 의 네 항을 α = 1, −1, i, −i 로 늘어놓은 것이다. 출처는 이 Lemma 의 증명을 5장 연습문제 6.3(p.150)으로 돌리고, 연습문제 6.3 은 같은 식(α = ±1, ±i 의 합)과 실수의 경우(A = A* 일 때의 (1/4)[(A(x + y), x + y) − (A(x − y), x − y)])를 증명하게 한다. 이 항목은 각 α 에서 ⟨T(x + αy), x + αy⟩ 를 펼쳐 네 식을 더했다. 출처 7장 1.3(p.199)은 A = A* 이면 (Ax, x) 가 실수라고 적은 뒤 Lemma 1.1 '모든 x ∈ ℂⁿ 에서 (Ax, x) 가 실수이면 A = A*' 를 진술하고, 그 증명을 연습문제 1.4(p.200)로 두며 Lemma 1.2 를 쓰라고 힌트를 준다. 이 항목의 (2), (3)은 출처 Lemma 1.2 의 1 에서 곧바로 나오는 꼴이다. (4)의 사상은 출처 1장 3.1절(p.12)의 Rotation 의 예에서 각을 90도로 둔 회전과 같은 사상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(등호 조건·실수판 반례의 경계, ι 표기 통일의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이고 $S, T : V \to V$가 [[linear-maps-over-a-field|체 위의 선형사상]]의 뜻에서 $\mathbb{C}$-선형사상이라 하자. 읽는 약속은 복소 내적공간의 것이다.

1. (극화 항등식) 모든 $x, y \in V$에서
   $$
   \begin{aligned}
   &4 \langle Tx, y \rangle \\
   &\quad = \langle T(x + y), x + y \rangle \\
   &\qquad - \langle T(x - y), x - y \rangle \\
   &\qquad + i \langle T(x + iy), x + iy \rangle \\
   &\qquad - i \langle T(x - iy), x - iy \rangle
   \end{aligned}
   $$
   이다.
2. (자기 자신과의 내적이 모두 0인 사상) 모든 $x \in V$에서 $\langle Tx, x \rangle = 0$이면 모든 $x \in V$에서 $Tx = 0_V$이다.
3. (자기 자신과의 내적으로 사상 정하기) 모든 $x \in V$에서 $\langle Sx, x \rangle = \langle Tx, x \rangle$이면 $S = T$이다.
4. (실내적공간에서는 다르다) [[standard-inner-product|ℝⁿ 의 표준내적]]을 준 실내적공간 $\mathbb{R}^2$에서, 모든 $x = (x_1, x_2) \in \mathbb{R}^2$에서의 값이 $(-x_2, x_1)$인 함수 $R : \mathbb{R}^2 \to \mathbb{R}^2$는 [[linear-map|선형사상]]이고, 모든 $x$에서 $\langle Rx, x \rangle = 0$이지만 $R e_1 = e_2 \ne (0, 0)$이다. 여기서 $e_1$, $e_2$는 [[standard-basis|표준기저]]이다. 따라서 (2)에서 $\mathbb{C}$를 $\mathbb{R}$로, 복소 내적공간을 실내적공간으로 바꾼 문장은 거짓이다.
:::

:::english
Let $V$ be a complex inner product space and let $S, T : V \to V$ be $\mathbb{C}$-linear maps in the sense of the entry on linear maps over a field. The reading convention is that of complex inner product spaces.

1. (Polarization identity) For all $x, y \in V$,
   $$
   \begin{aligned}
   &4 \langle Tx, y \rangle \\
   &\quad = \langle T(x + y), x + y \rangle \\
   &\qquad - \langle T(x - y), x - y \rangle \\
   &\qquad + i \langle T(x + iy), x + iy \rangle \\
   &\qquad - i \langle T(x - iy), x - iy \rangle.
   \end{aligned}
   $$
2. (A map whose inner products with its arguments all vanish) If $\langle Tx, x \rangle = 0$ for every $x \in V$, then $Tx = 0_V$ for every $x \in V$.
3. (Determining a map by its inner products with its arguments) If $\langle Sx, x \rangle = \langle Tx, x \rangle$ for every $x \in V$, then $S = T$.
4. (It is different in real inner product spaces) In the real inner product space $\mathbb{R}^2$ with the standard inner product on $\mathbb{R}^n$, the function $R : \mathbb{R}^2 \to \mathbb{R}^2$ whose value at every $x = (x_1, x_2) \in \mathbb{R}^2$ is $(-x_2, x_1)$ is a linear map, and $\langle Rx, x \rangle = 0$ for every $x$, but $R e_1 = e_2 \ne (0, 0)$, where $e_1$, $e_2$ is the standard basis. Hence the sentence obtained from (2) by replacing $\mathbb{C}$ with $\mathbb{R}$ and the complex inner product space with a real inner product space is false.
:::

## 직관

[[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 극화 항등식은 네 벡터의 노름으로 내적 $\langle x, y \rangle$를 되찾았습니다. 그 식은 $\langle v, v \rangle$ 꼴의 값만 씁니다. 이 항목은 같은 일을 사상 $T$를 끼운 $\langle Tv, v \rangle$ 꼴의 값으로 합니다. $T = i_V$이면 (1)은 노름의 극화 항등식에 $4$를 곱한 것입니다.

그래서 복소 내적공간에서는 "자기 자신과의 내적" $\langle Tx, x \rangle$를 모든 $x$에서 알면 모든 $\langle Tx, y \rangle$를 알고, [[complex-inner-product-space|복소 내적]]의 (6)에 의해 $T$ 자체를 압니다((2), (3)). 비유로, 각 사람이 자기 자신에게 매긴 점수만 보고도 모든 사람이 서로에게 매긴 점수를 복원할 수 있다는 것입니다. 비유가 맞아떨어지는 곳은 (1)의 오른쪽이 "자기 자신에게 매긴 점수" $\langle Tv, v \rangle$만 쓴다는 점입니다.

실수에서는 이것이 깨집니다. 평면에서 모든 벡터를 90도 돌리는 사상 $R$은 각 벡터를 그것과 수직인 벡터로 보내므로 $\langle Rx, x \rangle$가 늘 $0$이지만 $R$은 영사상이 아닙니다((4)). 복소수에서 이 반례가 통하지 않는 까닭은 (1)이 $i$를 곱한 두 항 $\langle T(x \pm iy), x \pm iy \rangle$를 쓰기 때문입니다. 실수판 식([[norm-in-inner-product-space|내적공간의 노름]]의 극화 항등식과 같은 꼴)은 그 두 항이 없어서 $\langle Tx, y \rangle$와 $\langle Ty, x \rangle$의 평균만 되찾고, 그 둘이 같을 때만 $\langle Tx, y \rangle$를 줍니다.

## 증명

:::idea
각 $\alpha \in \{1, -1, i, -i\}$에서 $\langle T(x + \alpha y), x + \alpha y \rangle$를 내적의 두 자리의 선형성과 켤레선형성으로 네 항으로 펼치고, $\alpha$를 곱해 더하면 $\langle Tx, y \rangle$의 항만 $4$배로 남는다. (2)와 (3)은 (1)과 [[complex-inner-product-space|복소 내적]]의 판정 (6), (7)에서 나온다.
:::

:::hint
$\langle T(x + \alpha y), x + \alpha y \rangle = \langle Tx, x \rangle + \overline{\alpha} \langle Tx, y \rangle + \alpha \langle Ty, x \rangle + \alpha \overline{\alpha} \langle Ty, y \rangle$입니다. 네 $\alpha$에서 $\alpha \overline{\alpha} = 1$입니다.
:::

:::proof
아래에서 "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "벡터공간의 ($n$)"은 [[vector-space-over-a-field|체 위의 벡터공간]], "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 복소수끼리의 계산에 가환환의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다. [[complex-number|복소수]]의 곱셈의 정의에 의해 $ii = -1$이고, 켤레의 (1)과 (4)에 의해 $\overline{1} = 1$, $\overline{-1} = -1$, $\overline{i} = -i$, $\overline{-i} = i$이다.

**(1)의 증명.** $x, y \in V$와 복소수 $\alpha$에 대하여 $Q(\alpha) = \langle T(x + \alpha y), x + \alpha y \rangle$로 두자. $T$가 선형이므로 $T(x + \alpha y) = Tx + \alpha Ty$이고, 내적의 (1)을 두 자리에 쓰면
$$
\begin{aligned}
Q(\alpha) = {}&\langle Tx, x \rangle + \overline{\alpha} \langle Tx, y \rangle \\
&+ \alpha \langle Ty, x \rangle + \alpha \overline{\alpha} \langle Ty, y \rangle
\end{aligned}
$$
이다. $a = \langle Tx, x \rangle$, $p = \langle Tx, y \rangle$, $q = \langle Ty, x \rangle$, $d = \langle Ty, y \rangle$로 두고 네 $\alpha$에서 $\alpha Q(\alpha)$를 계산하면, 앞 문단의 켤레와 $ii = -1$에 의해
$$
\begin{aligned}
1 \cdot Q(1) &= a + p + q + d, \\
(-1)\, Q(-1) &= -a + p + q - d, \\
i\, Q(i) &= ia + p - q + id, \\
(-i)\, Q(-i) &= -ia + p - q - id
\end{aligned}
$$
이다. 예컨대 셋째 줄은 $i(a + (-i)p + iq + i(-i)d) = ia + p - q + id$이다. 네 줄을 더하면 $a$, $q$, $d$의 항은 지워지고 $4p$가 남는다. 한편 벡터공간의 (1)의 (iii)에 의해 $(-1)y = -y$, $(-i)y = -(iy)$이므로 $Q(1)$, $Q(-1)$, $Q(i)$, $Q(-i)$는 차례로 $\langle T(x + y), x + y \rangle$, $\langle T(x - y), x - y \rangle$, $\langle T(x + iy), x + iy \rangle$, $\langle T(x - iy), x - iy \rangle$이다. 따라서 (1)이 성립한다.

**(2)의 증명.** 모든 $v$에서 $\langle Tv, v \rangle = 0$이라 하자. $x, y \in V$이면 (1)의 오른쪽의 네 값이 모두 $0$이므로 $4 \langle Tx, y \rangle = 0$이다. 복소수체의 (2)에 의해 $4 = \iota(4) \ne 0$이므로 체에서 $\langle Tx, y \rangle = 4^{-1} \cdot 0 = 0$이다. $x$를 고정하면 이것이 모든 $y$에서 성립하므로 내적의 (6)에 의해 $Tx = 0_V$이다.

**(3)의 증명.** $x, y \in V$라 하자. (1)을 $S$와 $T$에 각각 쓰고 빼면, 가정에 의해 오른쪽의 대응하는 네 값이 같으므로($v = x + y$ 등에서 $\langle Sv, v \rangle = \langle Tv, v \rangle$) $4 \langle Sx, y \rangle - 4 \langle Tx, y \rangle = 0$이고, (2)의 증명과 같이 $\langle Sx, y \rangle = \langle Tx, y \rangle$이다. 이것이 모든 $x$와 $y$에서 성립하므로 내적의 (7)의 셋째 문장(집합 $U = V$와 함수 $S$, $T$)에 의해 $S = T$이다.

**(4)의 증명.** [[real-function-space|(G)]]에 의해 $x$에서의 값이 $(-x_2, x_1)$인 함수 $R$이 있다. [[real-function-space|실숫값 함수의 공간]]의 덧셈과 스칼라배는 성분마다이므로, $x, y \in \mathbb{R}^2$와 실수 $c$에서 $R(x + y) = (-(x_2 + y_2), x_1 + y_1) = Rx + Ry$이고 $R(cx) = (-(cx_2), cx_1) = cRx$이다([[real-number-arithmetic|(K12)]]). 따라서 [[linear-map|선형사상]]의 정의에 의해 $R$은 선형사상이다. ℝⁿ 의 표준내적의 정의에 의해 $\langle Rx, x \rangle = (-x_2)x_1 + x_1 x_2$이고, (K12)와 (K1), (K3)에 의해 이것은 $0$이다. $e_1 = (1, 0)$이므로 $Re_1 = (-0, 1) = (0, 1) = e_2$이고, $e_2$의 둘째 성분이 $1 \ne 0$이므로 $e_2 \ne (0, 0)$이다. 이 $R$에 대해 "모든 $x$에서 $\langle Rx, x \rangle = 0$"은 참이고 "모든 $x$에서 $Rx = 0$"은 거짓이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ 위의 곱셈 사상]
복소 내적공간 $\mathbb{C}$([[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4))에서 복소수 $\lambda$를 곱하는 사상 $Tz = \lambda z$는 $\mathbb{C}$-선형사상이고, $\langle Tz, z \rangle = \lambda z \overline{z}$입니다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 이것은 $\lambda\, \iota(|z|^2)$입니다. 모든 $z$에서 이 값이 $0$이면 $z = 1$에서 $\lambda = 0$이므로 $T$는 모든 값이 $0$인 사상이고, (2)와 맞습니다. $\lambda = i$이면 $\langle Tz, z \rangle = i|z|^2$은 $z \ne 0$에서 $0$이 아닙니다. 실수에서 90도 회전이 하던 일을 $\mathbb{C}$에서 $i$를 곱하는 사상이 하지만, 복소 내적은 그것을 $0$으로 보지 않습니다.
:::

:::example[ℂ² 에서 극화 항등식을 확인하기]
$\mathbb{C}^2$에 표준내적을 주고 $T(z_1, z_2) = (z_2, 0)$이라 합시다. $T$는 $\mathbb{C}$-선형사상입니다. $x = e_1 = (1, 0)$, $y = e_2 = (0, 1)$이면 $Tx = (0, 0)$이므로 왼쪽은 $4 \langle Tx, y \rangle = 0$입니다. 오른쪽의 네 값은, $v = (a, b)$에서 $\langle Tv, v \rangle = b\overline{a}$이므로, $v = (1, 1)$에서 $1$, $v = (1, -1)$에서 $-1$, $v = (1, i)$에서 $i$, $v = (1, -i)$에서 $-i$입니다. 오른쪽은 $1 - (-1) + i \cdot i - i \cdot (-i) = 1 + 1 - 1 - 1 = 0$이어서 왼쪽과 같습니다. 자리를 바꾸어 $x = e_2$, $y = e_1$이면 $Tx = e_1$이고 왼쪽은 $4$입니다. 이때 $v = x + \alpha y = (\alpha, 1)$에서 $\langle Tv, v \rangle = \overline{\alpha}$이므로 오른쪽은 $1 - (-1) + i(-i) - i(i) = 1 + 1 + 1 + 1 = 4$입니다.
:::

## 확인 질문

:::check[복소 내적공간 $V$의 $\mathbb{C}$-선형사상 $T$가 모든 $x$에서 $\langle Tx, x \rangle = 3\langle x, x \rangle$를 만족하면 $T$는 무엇인가?]
값이 $3x$인 사상 $S$는 $\mathbb{C}$-선형사상이고 복소 내적의 (1)에 의해 $\langle Sx, x \rangle = 3\langle x, x \rangle$입니다. 따라서 모든 $x$에서 $\langle Sx, x \rangle = \langle Tx, x \rangle$이고 (3)에 의해 $T = S$, 곧 모든 $x$에서 $Tx = 3x$입니다.
:::

:::check[(4)의 $R$에서 $\langle Re_1, e_2 \rangle$와 $\langle Re_2, e_1 \rangle$은 무엇인가?]
$Re_1 = e_2$이고 $Re_2 = (-1, 0)$이므로 $\langle Re_1, e_2 \rangle = 1$, $\langle Re_2, e_1 \rangle = -1$입니다. 실수판의 극화 식 $4^{-1}\bigl(\langle R(x + y), x + y \rangle - \langle R(x - y), x - y \rangle\bigr)$은 $\langle Rx, y \rangle$와 $\langle Ry, x \rangle$의 평균을 주는데, $x = e_1$, $y = e_2$에서 그 평균은 $0$이어서 $\langle Re_1, e_2 \rangle = 1$을 되찾지 못합니다.
:::
