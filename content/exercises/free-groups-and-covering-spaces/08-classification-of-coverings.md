---
written_by: Claude
status: reviewed
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Corollary 7.10 뒤의 Covering spaces of lense spaces 문단, p. 21 — 문제 '여덟 사원수의 군으로 나눈 SU(2)'와 같은 발상(출처는 순환군으로 나눈 홀수 차원 구면의 피복을 그 부분군으로 나눈 구면으로 적는다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Corollary 7.10 뒤의 그림, p. 20 — 문제 '원소가 12개인 사원수의 군'과 같은 발상(출처는 기본군이 Σ₃ 인 공간의 경로연결 피복 넷과 그 사이의 사상을 그림으로 적는다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Example 7.11, p. 21 — 문제 '비틀린 궤도공간의 장수가 2인 피복'과 같은 발상(출처는 뫼비우스 띠의 장수가 짝수인 피복 공간은 원기둥, 홀수인 것은 뫼비우스 띠라고 적는다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Example 7.7, p. 19 — 문제 '하와이 귀걸이에서 부분군을 주는 피복'과 같은 공간(출처는 이 공간에 단일연결인 피복 공간이 없다고 적는다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Corollary 7.10 뒤의 Covering spaces of the circle 문단, p. 20–21 — 문제 '두 피복 위에 함께 놓이는 피복'의 3과 같은 발상(출처는 원의 두 피복 사이에 사상이 있는 것을 장수의 나누어떨어짐으로 적고 그 사상을 모두 적는다)"
added: 2026-12-22
---

:::exercise[여덟 사원수의 군으로 나눈 $\operatorname{SU}(2)$]
$G$가 $\operatorname{SU}(2)$의 유한 부분군이고, $\operatorname{SU}(2)$에 왼쪽 곱 $g \cdot q = gq$로 작용한다고 하자. 궤도공간을 $X_G = G \backslash \operatorname{SU}(2)$로 쓴다.

1. $X_G$는 경로연결이고 국소 경로연결이며 반국소 단일연결임을 보이고, 모든 점에서의 기본군이 $G$와 동형임을 보여라.
2. $G$가 여덟 사원수 $\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}$의 군일 때, 경로연결 공간에서 $X_G$로 가는 피복 사상을 $X_G$ 위의 위상동형을 같은 것으로 보아 모두 찾고, 장수와 덮개 변환군을 구하여라.
3. 2의 피복 가운데 정규 피복이 아닌 것이 있는가?
:::

:::solution
"작용의 ($n$)"은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의, "분류의 ($n$)"은 [[classification-of-coverings|피복의 분류]]의, "정규의 ($n$)"은 [[normal-covering|정규 피복과 덮개 변환군]]의 번호이다.

**1.** $q$를 $gq$로 보내는 함수는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이므로 $G$는 위상동형사상으로 작용한다. $gq = q$이면 $g = \mathbf{1}$이다. $\operatorname{SU}(2)$는 거리공간이므로 하우스도르프 공간이고 $G$는 유한군이므로, 작용의 (5)와 (2)에 의해 표준 몫사상 $\operatorname{SU}(2) \to X_G$는 피복 사상이다. [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이므로 작용의 (4)의 (iii)에 의해 $X_G$의 모든 점에서의 기본군은 $G$와 동형이다.

$X_G$는 경로연결 공간의 연속 상이므로 경로연결이다. $\operatorname{SU}(2)$는 국소 경로연결이므로([[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 (v)) [[maps-of-coverings|피복 공간 사이의 사상]]의 (2)에 의해 $X_G$도 그렇다. [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (5)의 (ii)에 의해 $X_G$는 반국소 단일연결이다.

**2.** 1에 의해 분류와 정규의 결과를 쓸 수 있다. 기본군을 $G$로 바꾸어 읽고 $G$의 부분군 $H$를 모두 찾는다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H|$는 $1$, $2$, $4$, $8$ 가운데 하나이다. $\mathbf{1}$과 $-\mathbf{1}$이 아닌 여섯 원소의 제곱은 $-\mathbf{1}$이고, 그 위수는 $4$이다.

- $|H| = 2$이면 $\mathbf{1}$이 아닌 원소의 위수가 $2$이므로 $H = \{\mathbf{1}, -\mathbf{1}\}$이다.
- $|H| = 4$이면 $H$에는 위수가 $4$인 원소 $u$가 들어 있고 $H = \langle u \rangle$이다. $-u = u^{-1}$이므로 $H$는 $\langle \mathbf{i} \rangle$, $\langle \mathbf{j} \rangle$, $\langle \mathbf{k} \rangle$ 가운데 하나이고 이 셋은 서로 다르다.

$-\mathbf{1}$은 모든 원소와 교환되므로 $\{\mathbf{1}, -\mathbf{1}\}$은 정규부분군이고, $|H| = 4$이면 지표가 $2$이므로 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $H$는 정규부분군이다. 곧 여섯 부분군은 모두 정규이고 켤레류마다 원소가 하나이다. 분류의 (1), (2), (4)와 정규의 (7)의 (i)에 의해 피복은 다음 여섯이다.

| 부분군 $H$ | 장수 | 덮개 변환군 $G/H$ |
|---|---|---|
| $\{\mathbf{1}\}$ | $8$ | $G$ |
| $\{\mathbf{1}, -\mathbf{1}\}$ | $4$ | $\mathbb{Z}_2 \times \mathbb{Z}_2$ |
| $\langle \mathbf{i} \rangle$ | $2$ | $\mathbb{Z}_2$ |
| $\langle \mathbf{j} \rangle$ | $2$ | $\mathbb{Z}_2$ |
| $\langle \mathbf{k} \rangle$ | $2$ | $\mathbb{Z}_2$ |
| $G$ | $1$ | 자명군 |

둘째 줄을 확인하자. $E = \{\mathbf{1}, -\mathbf{1}\}$이면 $G/E$의 원소는 $4$개이다. $\mathbf{i}^2 = \mathbf{j}^2 = -\mathbf{1}$이고 $\mathbf{j}\mathbf{i} = -\mathbf{i}\mathbf{j}$이므로 $x = \mathbf{i}E$와 $y = \mathbf{j}E$는 제곱이 항등원이고 서로 교환된다. $([m], [n])$을 $x^m y^n$으로 보내는 함수 $\mathbb{Z}_2 \times \mathbb{Z}_2 \to G/E$는 준동형이고, 값 $E$, $\mathbf{i}E$, $\mathbf{j}E$, $\mathbf{k}E$가 서로 다르므로 동형사상이다.

**3.** 없다. 모든 부분군이 정규부분군이므로 정규의 (1)에 의해 여섯 피복이 모두 정규 피복이다. $\mathbf{i}\mathbf{j} \ne \mathbf{j}\mathbf{i}$이므로 기본군은 아벨군이 아니다. 기본군이 아벨군이라는 것은 모든 경로연결 피복이 정규이기 위한 충분조건이지만(정규의 (6)의 (ii)) 필요조건은 아니다.
:::

:::exercise[정규 피복을 두 단계로 나누기]
$X$가 국소 경로연결 공간이고 $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$가 피복 사상이며 $Y_1$, $Y_2$는 공집합이 아닌 경로연결 공간이라 하자. $h : Y_1 \to Y_2$가 $X$ 위의 사상이라 하자.

1. $p_1$이 정규 피복 사상이면 $h$도 정규 피복 사상임을 보여라.
2. $h$와 $p_2$가 모두 정규 피복 사상이어도 $p_1 = p_2 \circ h$는 정규 피복 사상이 아닐 수 있음을, [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)의 군 $\Gamma$와 $X = \Gamma \backslash (\mathbb{R} \times \mathbb{R})$으로 보여라. (귀띔: $3 \mid k + n$인 $\alpha^{2k}\beta^n$ 전체를 생각하여라.)
:::

:::solution
"정규의 ($n$)"은 [[normal-covering|정규 피복과 덮개 변환군]]의 번호이다.

**1.** [[maps-of-coverings|피복 공간 사이의 사상]]의 (5)에 의해 $h$는 피복 사상이다. $y_1 \in Y_1$을 잡고 $y_2 = h(y_1)$, $x_0 = p_1(y_1) = p_2(y_2)$라 하자. $L = h_*(\pi_1(Y_1, y_1))$로 두면 $(p_2)_*(L) = (p_1)_*(\pi_1(Y_1, y_1))$이고, 이것은 가정에 의해 $\pi_1(X, x_0)$의 정규부분군이다.

$b \in \pi_1(Y_2, y_2)$이고 $c \in L$이라 하자. $(p_2)_*(bcb^{-1})$은 $(p_2)_*(L)$의 원소 $(p_2)_*(c)$의 켤레이므로 $(p_2)_*(L)$에 든다. 곧 $(p_2)_*(bcb^{-1}) = (p_2)_*(c')$인 $c' \in L$이 있다. [[lifting-correspondence|들어올림 대응]]의 (5)에 의해 $(p_2)_*$는 단사이므로 $bcb^{-1} = c' \in L$이다. 그러므로 $L$은 $\pi_1(Y_2, y_2)$의 정규부분군이고, 정규의 (1)에 의해 $h$는 정규 피복 사상이다.

**2.** $\mathbb{R} \times \mathbb{R}$은 $X$의 보편 피복 공간이고 $X$는 경로연결이고 국소 경로연결이므로, [[universal-covering|보편 피복]]의 (2)에 의해 $X$는 반국소 단일연결이다. 기본군은 $\Gamma$와 동형이다. 기본군을 $\Gamma$로 바꾸어 읽자. 곱의 식
$$
\begin{aligned}
&(\alpha^m \beta^n)(\alpha^k \beta^l) \\
&\quad = \alpha^{m + k} \beta^{(-1)^k n + l}
\end{aligned}
$$
에서 $m$과 $k$가 짝수이면 지수끼리 더하는 것과 같다. 따라서
$$
\begin{aligned}
K &= \{\alpha^{2k}\beta^n : k, n \in \mathbb{Z}\}, \\
H &= \{\alpha^{2k}\beta^n \in K : 3 \mid k + n\}
\end{aligned}
$$
은 $\Gamma$의 부분군이고 $K$는 아벨군이다.

- $\alpha^m\beta^n$을 $[m] \in \mathbb{Z}_2$로 보내는 함수는 준동형이고 그 핵이 $K$이므로 $K$는 $\Gamma$의 정규부분군이다.
- $K$가 아벨군이므로 $H$는 $K$의 정규부분군이다.
- $\alpha^2\beta^{-1} \in H$이다. 그런데 $\alpha\beta\alpha^{-1} = \beta^{-1}$이므로 $\alpha(\alpha^2\beta^{-1})\alpha^{-1} = \alpha^2\beta$이고, $k + n = 2$는 $3$의 배수가 아니므로 이것은 $H$에 들지 않는다. $H$는 $\Gamma$의 정규부분군이 아니다.

[[classification-of-coverings|피복의 분류]]의 (1)의 (i)로 $H$와 $K$를 주는 경로연결 피복 $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$와 점 $y_1$, $y_2$를 잡는다. $H \subseteq K$이므로 그 항목의 (3)의 (i)에 의해 $h(y_1) = y_2$인 $X$ 위의 사상 $h$가 있다. 정규의 (1)에 의해 $p_2$는 정규이고 $p_1$은 정규가 아니다. $\pi_1(Y_2, y_2)$는 단사인 $(p_2)_*$에 의해 $K$와 동형이므로 아벨군이고, 정규의 (6)의 (ii)에 의해 $h$는 정규이다.
:::

:::exercise[비틀린 궤도공간의 장수가 2인 피복]
$\Gamma$, $\alpha$, $\beta$는 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)의 것이고 $X = \Gamma \backslash (\mathbb{R} \times \mathbb{R})$이라 하자.

1. $\Gamma$의 지표가 $2$인 부분군은 정확히 셋임을 보여라.
2. 장수가 $2$인 $X$의 경로연결 피복은 $X$ 위의 위상동형을 같은 것으로 보면 몇 가지인가?
3. 2의 피복 공간의 기본군은 하나만 $\mathbb{Z} \times \mathbb{Z}$와 동형이고 나머지는 $\Gamma$와 동형임을 보여라.
:::

:::solution
"예의 ($n$)"은 작용으로 얻는 피복의 예의 번호이고, "분류의 ($n$)"은 [[classification-of-coverings|피복의 분류]]의 번호이다. 예의 (2)의 (i)에 의해 $\Gamma$의 모든 원소는 $\alpha^m\beta^n$으로 한 가지로만 쓰이고
$$
\begin{aligned}
&(\alpha^m \beta^n)(\alpha^k \beta^l) \\
&\quad = \alpha^{m + k} \beta^{(-1)^k n + l}
\end{aligned}
$$
이다.

**1.** $H$가 지표가 $2$인 부분군이면 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규부분군이고, $\Gamma/H$는 원소가 둘인 군이므로 $\mathbb{Z}_2$와 동형이다. 따라서 $H$는 전사 준동형 $f : \Gamma \to \mathbb{Z}_2$의 핵이다. $f(\alpha) = [u]$, $f(\beta) = [v]$라 하면
$$
f(\alpha^m\beta^n) = [mu + nv]
$$
이다. 거꾸로 $(-1)^k n$과 $n$의 차는 짝수이므로, 정수 $u$, $v$가 무엇이든 이 식은 준동형을 정한다. 전사인 것은 $u$와 $v$가 둘 다 짝수이지는 않을 때이다. 그 핵은 $([u], [v])$가 $([1], [0])$, $([0], [1])$, $([1], [1])$일 때 차례로
$$
\begin{aligned}
B_1 &= \{\alpha^m\beta^n : 2 \mid m\}, \\
B_2 &= \{\alpha^m\beta^n : 2 \mid n\}, \\
B_3 &= \{\alpha^m\beta^n : 2 \mid m + n\}
\end{aligned}
$$
이다. $\beta$는 $B_1$에만, $\alpha$는 $B_2$에만, $\alpha\beta$는 $B_3$에만 들므로 셋은 서로 다르다.

**2.** 예의 (2)의 (ii)와 (iii)에 의해 $X$는 경로연결이고 국소 경로연결이며 기본군은 $\Gamma$와 동형이다. 단일연결 공간 $\mathbb{R} \times \mathbb{R}$이 $X$의 피복 공간이므로 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (5)의 (ii)에 의해 $X$는 반국소 단일연결이다. 분류의 (4)에 의해 장수가 $2$인 경로연결 피복은 지표가 $2$인 부분군에 대응하고, $B_1$, $B_2$, $B_3$은 정규부분군이므로 서로 켤레가 아니다. 그러므로 분류의 (2)의 (iii)에 의해 정확히 $3$가지이다.

**3.** 피복 공간의 기본군은 [[lifting-correspondence|들어올림 대응]]의 (5)에 의해 대응하는 부분군과 동형이다.

$B_1$의 원소는 $\alpha^{2k}\beta^n$이고, $m$과 $k$가 짝수일 때의 곱의 식에 의해 $(k, n)$을 $\alpha^{2k}\beta^n$으로 보내는 함수는 $\mathbb{Z} \times \mathbb{Z}$에서 $B_1$로의 동형사상이다.

$i = 2, 3$에서 $\alpha' \in B_i$와 $\beta' \in B_i$를 다음과 같이 둔다.

- $i = 2$이면 $\alpha' = \alpha$, $\beta' = \beta^2$이다.
- $i = 3$이면 $\alpha' = \alpha\beta$, $\beta' = \beta^2$이다.

$\alpha\beta^2\alpha^{-1} = \beta^{-2}$이고 $\beta$는 $\beta^2$과 교환되므로 두 경우 모두 $\alpha'\beta'\alpha'^{-1} = \beta'^{-1}$이다. 따라서 모든 정수 $n$, $k$에서 $\beta'^n\alpha'^k = \alpha'^k\beta'^{(-1)^k n}$이고, $\Gamma$에서와 같은 곱의 식이 성립한다. 곧
$$
f_i(\alpha^m\beta^n) = \alpha'^m\beta'^n
$$
으로 정한 $f_i : \Gamma \to B_i$는 준동형이다.

$f_i$가 전단사임을 보자. $i = 2$이면 $f_2(\alpha^m\beta^n) = \alpha^m\beta^{2n}$이므로 분명하다. $i = 3$이면 $(\alpha\beta)^2 = \alpha^2\beta^{-1+1} = \alpha^2$이므로, $m$이 짝수이면 $\alpha'^m = \alpha^m$이고 홀수이면 $\alpha'^m = \alpha^{m-1}\alpha\beta = \alpha^m\beta$이다. 그러므로
$$
f_3(\alpha^m\beta^n) =
\begin{cases}
\alpha^m\beta^{2n} & (2 \mid m), \\
\alpha^m\beta^{2n + 1} & (2 \nmid m)
\end{cases}
$$
이다. $B_3$의 원소는 $m$과 $\beta$의 지수가 함께 짝수이거나 함께 홀수인 것이므로 $f_3$은 $B_3$으로의 전단사이다.

따라서 $B_2 \cong B_3 \cong \Gamma$이다. $\Gamma$는 아벨군이 아니므로(예의 (2)의 (i)) $\mathbb{Z} \times \mathbb{Z}$와 동형이 아니고, $\mathbb{Z} \times \mathbb{Z}$와 동형인 것은 $B_1$에 대응하는 하나뿐이다.
:::

:::exercise[장수가 소수인 원환면의 피복]
$p$가 소수이고 $T = \mathbb{T} \times \mathbb{T}$라 하자. $c \in \{0, 1, \dots, p - 1\}$에 대하여 함수 $f_c, g : T \to T$를
$$
\begin{aligned}
f_c(z, w) &= (z,\ z^c w^p), \\
g(z, w) &= (z^p,\ w)
\end{aligned}
$$
로 정한다.

1. $f_c$와 $g$는 장수가 $p$인 피복 사상이고 덮개 변환군은 $\mathbb{Z}_p$와 동형임을 보여라.
2. $\mathbb{Z} \times \mathbb{Z}$의 지표가 $p$인 부분군은 정확히 $p + 1$개임을 보여라.
3. 장수가 $p$인 $T$의 모든 경로연결 피복은 $f_0, \dots, f_{p-1}, g$ 가운데 정확히 하나와 $T$ 위에서 위상동형임을 보여라.
:::

:::solution
"작용의 ($n$)"은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 번호이고, "회전군의 ($n$)"은 [[coverings-of-circle-and-torus|원의 피복과 회전군의 피복]]의 번호이다. $\mu_p$는 [[roots-of-unity|1 의 n제곱근]]의 군이고 $q_p(z) = z^p$이다.

**1.** $\mu_p$가 $T$에 $\zeta \cdot (z, w) = (z, \zeta w)$로 작용하게 하자. $T$는 하우스도르프 공간이고 $\mu_p$는 유한군이며, $\zeta \ne 1$이면 $\zeta w \ne w$이다. 작용의 (5)에 의해 이 작용은 판을 가른다.

$f_c$는 $(z, w)$를 $(z, w^p)$으로 보내는 함수와 $(z, w)$를 $(z, z^c w)$로 보내는 함수의 합성이다. 앞의 것은 열린 사상인 연속 전사 $i_{\mathbb{T}}$와 $q_p$를 성분마다 쓴 것이므로([[number-of-sheets|피복 사상의 장수]]의 (3)의 (i)과 (4)의 (i)) [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (iv)에 의해 열린 사상인 연속 전사이다. 뒤의 것은 역함수가 $(z, z^{-c}w)$를 값으로 하는 위상동형사상이다. 따라서 $f_c$도 열린 사상인 연속 전사이다. $f_c(z, w) = f_c(z', w')$인 것은 $z = z'$이고 $w^p = w'^p$일 때, 곧 $(z', w')$이 $(z, w)$의 궤도에 들 때이다. 작용의 (6)에 의해 $f_c$는 피복 사상이고, 작용의 (3)에 의해 $\operatorname{Deck}(f_c) \cong \mu_p \cong \mathbb{Z}_p$이다. 섬유는 궤도이므로 원소가 $p$개이고 장수는 $p$이다.

$g$에는 작용 $\zeta \cdot (z, w) = (\zeta z, w)$를 써서 같은 결론을 얻는다.

**2.** $A = \mathbb{Z} \times \mathbb{Z}$라 하고
$$
\begin{aligned}
L_c &= \{(m, n) \in A : p \mid n - cm\}, \\
L_\infty &= \{(m, n) \in A : p \mid m\}
\end{aligned}
$$
으로 둔다. 이들은 $(m, n)$을 $[n - cm]$으로, 또는 $[m]$으로 보내는 전사 준동형 $A \to \mathbb{Z}_p$의 핵이므로 지표가 $p$이다. $(1, c)$는 $L_0, \dots, L_{p-1}, L_\infty$ 가운데 $L_c$에만 들고 $(0, 1)$은 $L_\infty$에만 들므로 이 $p + 1$개는 서로 다르다.

$H$가 지표가 $p$인 부분군이라 하자. $A/H$는 원소가 $p$개인 군이므로 모든 $x \in A$에서 $px \in H$이다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)). $u = (0, 1) + H$라 하자.

- $u$가 항등원이면 $(0, 1) \in H$이고 $(p, 0) \in H$이므로 $L_\infty \subseteq H$이다.
- $u$가 항등원이 아니면 같은 항목의 (3)에 의해 $u$는 $A/H$를 생성한다. 그래서 $(-1, 0) + H = c \cdot u$인 $c \in \{0, \dots, p - 1\}$가 있고, $(1, c) \in H$이다. $(0, p) \in H$이고 $L_c$의 원소는 $m(1, c) + k(0, p)$로 쓰이므로 $L_c \subseteq H$이다.

$L \subseteq H$이고 두 지표가 모두 $p$이면 $L = H$이다. $x + L$을 $x + H$로 보내는 함수 $A/L \to A/H$가 원소가 $p$개인 두 집합 사이의 전사이므로 단사이고, $x \in H$이면 $x + L$과 $L$의 값이 같아 $x \in L$이기 때문이다. 그러므로 $H$는 위의 $p + 1$개 가운데 하나이다.

**3.** [[fundamental-group-of-torus|원환면의 기본군]]의 $\eta_{m,n}$에 대하여
$$
\begin{aligned}
f_c \circ \eta_{m,n} &= \eta_{m,\,cm + pn}, \\
g \circ \eta_{m,n} &= \eta_{pm,\,n}
\end{aligned}
$$
이다. 점 $(1, 1)$에서의 부분군을 동형사상 $\Lambda$로 옮기면 $f_c$에서는 $\{(m, cm + pn) : m, n \in \mathbb{Z}\} = L_c$, $g$에서는 $L_\infty$이다. 회전군의 (2)의 (i)에 의해 $T$의 경로연결 피복은 이 부분군으로 $T$ 위의 위상동형까지 정해지고, 장수가 $p$인 것은 부분군의 지표가 $p$인 것과 같다. 2에 의해 지표가 $p$인 부분군은 $L_0, \dots, L_{p-1}, L_\infty$뿐이고 서로 다르므로 결론을 얻는다. $T$ 위의 위상동형을 같은 것으로 보면 장수가 $p$인 경로연결 피복은 $p + 1$가지이다.
:::

:::exercise[원소가 12개인 사원수의 군]
사원수 $a = \tfrac{1}{2}\mathbf{1} + \tfrac{\sqrt{3}}{2}\mathbf{i}$와 $b = \mathbf{j}$에 대하여 $G = \langle \{a, b\} \rangle \subseteq \operatorname{SU}(2)$라 하고, 문제 '여덟 사원수의 군으로 나눈 $\operatorname{SU}(2)$'의 궤도공간 $X = X_G$를 생각한다.

1. $a$의 위수는 $6$이고 $b^2 = a^3 = -\mathbf{1}$, $bab^{-1} = a^{-1}$임을 보이고, $|G| = 12$임을 보여라.
2. $G$의 부분군은 모두 $8$개이고, 켤레인 것을 같은 것으로 보면 $6$가지임을 보여라.
3. $X$의 경로연결 피복의 장수와 덮개 변환의 개수를 모두 구하고, 정규 피복이 아닌 것을 찾아라.
4. 장수가 $6$인 경로연결 피복에서 장수가 $3$인 경로연결 피복으로 가는 $X$ 위의 사상은 몇 개인가?
:::

:::solution
**1.** [[unit-quaternions|단위 사원수와 SU(2)]]의 (5)에 의해 모든 정수 $m$에서
$$
a^m = \Bigl(\cos\tfrac{m\pi}{3}\Bigr)\mathbf{1} + \Bigl(\sin\tfrac{m\pi}{3}\Bigr)\mathbf{i}
$$
이다. $a^m = \mathbf{1}$인 것은 $6 \mid m$일 때이므로 위수는 $6$이고, $a^3 = -\mathbf{1} = \mathbf{j}^2 = b^2$이다. $\mathbf{j}\mathbf{i}\mathbf{j}^{-1} = -\mathbf{k}\mathbf{j}^{-1} = \mathbf{k}\mathbf{j} = -\mathbf{i}$이므로 $bab^{-1} = \tfrac{1}{2}\mathbf{1} - \tfrac{\sqrt{3}}{2}\mathbf{i} = a^{-1}$이다.

$A = \langle a \rangle$라 하자. $b^2 \in A$이므로 [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (1)에 의해 $G$의 원소는 $0 \le m \le 5$인 $a^m$과 $a^m b$뿐이다. $a^m$은 $\mathbf{1}$과 $\mathbf{i}$의, $a^m b$는 $\mathbf{j}$와 $\mathbf{k}$의 실수배의 합이므로 둘은 겹치지 않는다. 따라서 $|G| = 12$이다.

**2.** $c = a^m b$이면 $c^2 = a^m(bab^{-1})^m b^2 = a^m a^{-m}b^2 = -\mathbf{1}$이다. 곧 $A$에 들지 않는 원소의 제곱은 $-\mathbf{1}$이고 위수는 $4$이다. $K$를 $G$의 부분군이라 하자.

- $K \subseteq A$이면 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (5)에 의해 $K$는 원소가 $1$, $2$, $3$, $6$개인 네 부분군 $\{\mathbf{1}\}$, $\langle a^3 \rangle$, $\langle a^2 \rangle$, $A$ 가운데 하나이다.
- $K \not\subseteq A$이면 $c \in K - A$를 잡는다. $d \in K - A$이면 $c$와 $d$는 $a^m b$ 꼴이므로 $c^{-1}d \in A$이다. 따라서 $K$는 $K \cap A$와 $c(K \cap A)$의 합집합이다. $c^2 = -\mathbf{1} \in K \cap A$이므로 $|K \cap A|$는 짝수이고 $2$나 $6$이다. $6$이면 $|K| = 12$이고 $K = G$이다. $2$이면 $K = \{\mathbf{1}, -\mathbf{1}, c, -c\} = \langle c \rangle$이다.

$c$는 $6$개이고 $\langle c \rangle$마다 $c$와 $-c$의 둘이 들어 있으므로 뒤의 꼴의 부분군은 $3$개이다. $-\mathbf{1} = a^3$이므로 그것은 $\langle b \rangle$, $\langle ab \rangle$, $\langle a^2b \rangle$이다. 부분군은 모두 $4 + 3 + 1 = 8$개이다.

$b a^m b^{-1} = a^{-m}$이므로 $A$의 네 부분군은 모두 $G$의 정규부분군이고, $G$도 그렇다. $ba = a^{-1}b$이므로 $a^{-m}ba^m = a^{-2m}b$이다. $m = 1$이면 $a^{-2}b = a^4b = -ab$이고 $m = 2$이면 $a^{-4}b = a^2b$이므로 $\langle b \rangle$, $\langle ab \rangle$, $\langle a^2b \rangle$는 서로 켤레이다. 켤레류는 $5 + 1 = 6$가지이다.

**3.** "분류의 ($n$)"은 [[classification-of-coverings|피복의 분류]]의, "정규의 ($n$)"은 [[normal-covering|정규 피복과 덮개 변환군]]의 번호이다. 앞에 적은 문제의 1에 의해 $X$는 두 항목의 가정을 만족하고 기본군은 $G$와 동형이다. 분류의 (2)와 (4)에 의해 경로연결 피복은 $X$ 위의 위상동형을 같은 것으로 보면 $6$가지이고, 장수는 지표이다.

$P = \langle b \rangle$이면 켤레가 $3$개이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (4)의 (i)에 의해 $[G : N_G(P)] = 3$이고 $|N_G(P)| = 4$이다. $P \subseteq N_G(P)$이므로 $N_G(P) = P$이다. 정규의 (4)에 의해 덮개 변환의 개수는 $|N_G(P)/P|$이다.

| 부분군 | 장수 | 덮개 변환의 개수 |
|---|---|---|
| $\{\mathbf{1}\}$ | $12$ | $12$ |
| $\langle a^3 \rangle$ | $6$ | $6$ |
| $\langle a^2 \rangle$ | $4$ | $4$ |
| $\langle b \rangle$ | $3$ | $1$ |
| $\langle a \rangle$ | $2$ | $2$ |
| $G$ | $1$ | $1$ |

정규의 (5)의 (ii)에 의해 정규 피복이 아닌 것은 장수가 $3$인 것 하나뿐이다.

**4.** 장수가 $6$인 피복을 $p_1 : Y_1 \to X$, $3$인 것을 $p_2 : Y_2 \to X$라 하고, $x_0$ 위의 섬유의 점 $y_1 \in Y_1$을 잡자. $X$ 위의 사상 $h$는 $h(y_1)$로 정해지고, $p_2$의 $x_0$ 위의 섬유의 점 $y_2$에 대하여 $h(y_1) = y_2$인 $h$가 있는 것은 분류의 (3)의 (i)에 의해 $P_{y_1} \subseteq P_{y_2}$일 때이다. 기본군을 $G$로 바꾸어 읽으면 $P_{y_1} = \{\mathbf{1}, -\mathbf{1}\}$이고 $P_{y_2}$는 $\langle b \rangle$, $\langle ab \rangle$, $\langle a^2b \rangle$ 가운데 하나이므로, 섬유의 어느 점 $y_2$에서도 이 조건이 성립한다. 섬유의 점이 $3$개이므로 사상은 정확히 $3$개이다.
:::

:::exercise[두 피복 위에 함께 놓이는 피복]
$X$가 경로연결이고 국소 경로연결이며 반국소 단일연결인 공집합이 아닌 공간이라 하자. $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$가 공집합이 아닌 경로연결 공간에서 오는 피복 사상이고 장수가 각각 자연수 $n_1$, $n_2$라 하자.

1. 경로연결 공간 $Y$와 피복 사상 $p : Y \to X$로서, $p$에서 $p_1$로 가는 $X$ 위의 사상과 $p_2$로 가는 $X$ 위의 사상이 모두 있고 장수가 $n_1 n_2$ 이하인 것이 있음을 보여라.
2. $\gcd(n_1, n_2) = 1$이면 1의 $p$의 장수는 $n_1 n_2$임을 보여라.
3. $X = \mathbb{T}$이고 $p_1(z) = z^4$, $p_2(z) = z^6$일 때, 1의 조건을 만족하는 $p$의 장수 가운데 가장 작은 것을 구하여라.
:::

:::solution
"분류의 ($n$)"은 [[classification-of-coverings|피복의 분류]]의 번호이다.

**1.** $x_0 \in X$와 그 위의 섬유의 점 $y_1 \in Y_1$, $y_2 \in Y_2$를 잡고 $G = \pi_1(X, x_0)$, $H = P_{y_1}$, $K = P_{y_2}$라 하자. 분류의 (4)의 (i)에 의해 $[G : H] = n_1$, $[G : K] = n_2$이다. $L = H \cap K$는 $G$의 부분군이고, 분류의 (1)의 (i)에 의해 $P_y = L$인 경로연결 피복 $p : Y \to X$와 점 $y \in Y$가 있다. $L \subseteq H$이고 $L \subseteq K$이므로 분류의 (3)의 (i)에 의해 두 사상이 있다.

$gL$을 $(gH, gK)$로 보내는 함수 $G/L \to (G/H) \times (G/K)$를 생각하자. $gL = g'L$인 것은 $g^{-1}g' \in H \cap K$일 때, 곧 $gH = g'H$이고 $gK = g'K$일 때이다([[left-coset|잉여류]]의 (3)). 그러므로 이 함수는 잘 정해지고 단사이다. 오른쪽 집합의 원소는 $n_1 n_2$개이므로 $L$의 지표는 유한하고 $n_1 n_2$ 이하이다. 분류의 (4)의 (i)에 의해 $p$의 장수도 그렇다.

**2.** $p$가 1의 조건을 만족한다고 하고 그 장수를 $n$이라 하자. $h_1 : Y \to Y_1$을 $X$ 위의 사상이라 하면 [[maps-of-coverings|피복 공간 사이의 사상]]의 (5)에 의해 $h_1$은 피복 사상이고 따라서 전사이다. $p$의 $x_0$ 위의 섬유 $E$는 $p_1$의 섬유의 점 $y$에 대한 $h_1^{-1}(\{y\})$들로 나뉜다. 이 조각들은 [[number-of-sheets|피복 사상의 장수]]의 (1)에 의해 원소의 개수가 모두 같고, 조각은 $n_1$개이다. [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)에 의해 $n$은 $n_1$의 배수이다. 같은 까닭으로 $n$은 $n_2$의 배수이다. $\gcd(n_1, n_2) = 1$이므로 $n_1 n_2 \mid n$이고, $n \le n_1 n_2$이므로 $n = n_1 n_2$이다.

**3.** 답은 $12$이다. 2의 논법은 $n \le n_1 n_2$를 쓰기 전까지 $\gcd(n_1, n_2) = 1$을 쓰지 않으므로, 장수는 $4$와 $6$의 공배수이고 따라서 $12$ 이상이다. $p(z) = z^{12}$은 장수가 $12$인 피복 사상이고
$$
(z^3)^4 = z^{12} = (z^2)^6
$$
이므로 $z^3$은 $p$에서 $p_1$로, $z^2$은 $p$에서 $p_2$로 가는 $\mathbb{T}$ 위의 사상이다. $12 \le 24$이므로 $p$는 1의 조건을 만족한다. 장수가 서로소가 아니면 $n_1 n_2$보다 작은 장수로도 된다.
:::

:::exercise[하와이 귀걸이에서 부분군을 주는 피복]
[[hawaiian-earring|하와이 귀걸이]]를 $X$로 쓴다. 곧 $X$는 자연수 $n$에 대한 원 $C_n = \{z \in \mathbb{C} : |z - 1/n| = 1/n\}$ 전체의 합집합이다. $c_n(s) = (1 - e(s))/n$으로 정한 $c_n$은 $0$에서의 $C_n$ 안의 닫힌 연속 경로이다. $r_n : X \to C_n$은 $C_n$의 점을 제자리에 두고 다른 점을 $0$으로 보내는 수축사상이다. 자연수 $n$마다 $f_n(x) = 1 - n\,r_n(x)$로 연속함수 $f_n : X \to \mathbb{T}$를 정하고, $\psi_n : \pi_1(X, 0) \to \mathbb{Z}$를 $(f_n)_*$와 [[fundamental-group-of-circle|원의 기본군]]의 동형사상 $\phi_0$의 합성이라 하자. "$K$를 주는 피복이 있다"는 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 (6)의 뜻이다.

1. $\psi_n([c_n]) = 1$이고, $m \ne n$이면 $\psi_n([c_m]) = 0$임을 보여라.
2. $\pi_1(X, 0)$의 부분군 $K$를 주는 피복이 있으면, $0$의 근방 $U$가 있어 $0$에서의 $U$ 안의 닫힌 연속 경로의 경로류가 모두 $K$에 듦을 보여라.
3. 모든 자연수 $n$에서 $\psi_n(a)$가 짝수인 $a \in \pi_1(X, 0)$ 전체의 집합을 $K$라 하자. $K$는 항등원 말고도 원소를 갖는 부분군이지만 $K$를 주는 피복은 없음을 보여라.
4. 자연수 $m$을 하나 고정하고, $\psi_m(a)$가 짝수인 $a \in \pi_1(X, 0)$ 전체의 부분군을 $K_m$이라 하자. $K_m$을 주는 장수가 $2$인 피복을 만들어라.
:::

:::solution
"귀걸이의 ($n$)"은 하와이 귀걸이의 번호이고, "섬유의 ($n$)"은 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호이다. 귀걸이의 (3)에 의해 $f_n$은 연속이고 값은 $\mathbb{T}$에 들며 $f_n(0) = 1$이다.

**1.** $c_n$의 값은 $C_n$에 들므로 $r_n(c_n(s)) = c_n(s) = (1 - e(s))/n$이고 $f_n(c_n(s)) = e(s) = \eta_1(s)$이다. 따라서 $\psi_n([c_n]) = \phi_0([\eta_1]) = 1$이다. $m \ne n$이면 귀걸이의 (1)에 의해 $C_m \cap C_n = \{0\}$이므로 $r_n(c_m(s)) = 0$이고 $f_n \circ c_m$은 $1$의 상수 연속 경로이다. 따라서 $\psi_n([c_m]) = 0$이다.

**2.** $p : Y \to X$가 피복 사상이고 $p(y) = 0$이며 $P_y = K$라 하자. $p$에 대하여 고르게 덮인 $0$의 근방 $U$와 $U$ 위의 판의 족을 잡고, $y$가 드는 판을 $V$라 하자. $\gamma$가 $0$에서의 $U$ 안의 닫힌 연속 경로이면, [[covering-map|피복 사상]]의 (1)의 (iv)에 의해 $\tilde\gamma = (p|_V)^{-1} \circ \gamma$는 $\gamma$의 들어올림이다. $V$에서 $0$ 위의 점은 $y$뿐이므로 $\tilde\gamma(0) = \tilde\gamma(1) = y$이다. 곧 $y \cdot [\gamma] = y$이고, 섬유의 (2)에 의해 $[\gamma] \in P_y = K$이다.

**3.** 짝수의 합과 덧셈에 대한 역원은 짝수이므로 $K$는 부분군이다. 1에 의해 $\psi_1([c_1]^2) = 2$이고 $n \ne 1$이면 $\psi_n([c_1]^2) = 0$이므로 $[c_1]^2 \in K$이다. $\psi_1$의 값이 $0$이 아니므로 $[c_1]^2$은 항등원이 아니다.

$K$를 주는 피복이 있다고 하고 2의 $U$를 잡자. 귀걸이의 (4)에 의해 $C_n \subseteq U$인 자연수 $n$이 있다. $c_n$은 $U$ 안의 닫힌 연속 경로이므로 $[c_n] \in K$이다. 그러나 $\psi_n([c_n]) = 1$은 홀수이다. 이것은 모순이므로 $K$를 주는 피복은 없다.

**4.** $X \times \mathbb{T}$의 부분공간
$$
Y = \{(x, w) \in X \times \mathbb{T} : w^2 = f_m(x)\}
$$
와 $p(x, w) = x$로 정한 $p : Y \to X$를 생각하자.

(피복 사상) $p$는 연속이고, 모든 $x$에서 $w^2 = f_m(x)$인 $w$는 정확히 둘이므로 전사이고 섬유의 원소는 둘이다. $x \in X$라 하자. $q_2(w) = w^2$은 피복 사상이므로([[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)) $q_2$에 대하여 고르게 덮인 $f_m(x)$의 근방 $N$과 $N$ 위의 판의 족 $\mathcal{W}$가 있다. $U = f_m^{-1}(N)$은 $x$의 근방이다. $W \in \mathcal{W}$마다
$$
V_W = Y \cap (U \times W)
$$
로 둔다. $V_W$들은 $Y$의 열린집합이고 서로 만나지 않으며 합집합은 $p^{-1}(U)$이다. $p$를 $V_W$로 제한한 것은 $U$로의 연속인 전단사이고, 그 역함수는 $x'$에서의 값이
$$
\bigl(x',\ (q_2|_W)^{-1}(f_m(x'))\bigr)
$$
인 연속함수이다. 그래서 $\{V_W : W \in \mathcal{W}\}$는 $U$ 위의 판의 족이고 $p$는 피복 사상이다.

(부분군) $0$ 위의 섬유는 $\{(0, 1), (0, -1)\}$이다. $a = [\gamma] \in \pi_1(X, 0)$이고 $k = \psi_m(a)$라 하자. $q_2$를 통하여 $1$에서 시작하는 $f_m \circ \gamma$의 들어올림을 $\delta$라 하면, $s$에서의 값이 $(\gamma(s), \delta(s))$인 연속 경로는 $(0, 1)$에서 시작하는 $\gamma$의 들어올림이다. $[f_m \circ \gamma] = [\eta_k]$이고, $\eta_k$의 들어올림 가운데 $1$에서 시작하는 것은 $s$를 $e(ks/2)$로 보내는 함수이므로, [[homotopy-lifting|호모토피 들어올림]]의 (3)의 (iii)에 의해 $\delta(1) = e(k/2) = (-1)^k$이다. 곧
$$
(0, 1) \cdot a = \bigl(0,\ (-1)^{\psi_m(a)}\bigr)
$$
이다. 섬유의 (2)에 의해 $P_{(0, 1)} = K_m$이다.

(경로연결) $a = [c_m]$이면 $(0, 1) \cdot a = (0, -1)$이고, 섬유의 (1)에 의해 $(0, -1) \cdot a^{-1} = (0, 1)$이다. $X$는 경로연결이므로 섬유의 (3)의 (iii)에 의해 $Y$는 경로연결이다.

따라서 $p$는 $K_m$을 주는 장수가 $2$인 피복이다. $c_n$이 $K_m$에 들지 않는 것은 $n = m$일 때뿐이고 $0$의 작은 근방은 $C_m$을 포함하지 않으므로 2의 조건과 맞는다.
:::
