---
title: 삼차곡면의 직선과 만나는 직선
title_en: Lines Meeting a Given Line on a Cubic Surface
aliases: [삼차곡면의 직선을 품는 평면, 직선과 만나는 열 직선, 직선을 지나는 다섯 평면, lines meeting a line on a cubic surface, tritangent planes through a line]
kind: theorem
field: algebraic-geometry
msc: ["14J26", "14N05"]
level: undergrad
summary: 매끄러운 삼차곡면에 있는 직선 하나와 만나는 다른 직선은 정확히 열 개이다. 그 직선을 품는 평면 가운데 곡면과 세 직선으로 만나는 것이 정확히 다섯이고, 다른 직선은 다섯 평면에 둘씩 놓인다. 다섯이라는 수는 평면을 움직이며 만든 판별식이 5차식이고 그 영점이 모두 단순하다는 데에서 나온다.
requires: [algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, projective-space-over-a-field, projective-algebraic-set, smooth-projective-hypersurface, formal-partial-derivatives, plane-algebraic-curve, line-and-plane-curve, intersections-in-projective-space, homogenization, polynomials-vanishing-everywhere-in-several-variables, discriminant-of-a-ternary-quadratic-form, binary-forms, basis-extension-over-a-field, characteristic-of-a-ring]
proof: full
sources:
  - ref: mckean-rational-lines-cubic-surfaces
    loc: "Lemma 2.8 의 증명 (p.8)"
    checked: original
    note: "출처는 매끄러운 삼차곡면의 직선마다 서로 만나는 직선의 쌍 다섯과 만난다는 것을 다른 책을 인용해 쓴다. (3)과 (4)가 이것이다. 이 항목은 직선을 품는 평면마다 이차식을 만들고 그 판별식의 영점을 세어 증명한다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "1.8.1 의 에카르트 점 (p.7), Exercise 10 의 풀이의 끝 (p.53), Exercise 13 의 풀이 (p.55–56)"
    checked: original
    note: "출처는 접평면이 곡면과 세 직선으로 만나는 점을 에카르트 점이라 부른다. 증명의 (나)는 평면의 세 직선이 이런 점 하나를 지나는 경우이다. '매끄럽지 않으면 다섯 평면이 없을 수 있다'의 곡면은 p.53 의 X₀ⁿ − X₁X₂⋯X_n 에서 n = 3 인 것과 부호와 부정원의 이름만 다르다. '세제곱의 합'의 곡면의 직선은 Exercise 13 의 풀이에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z, W]$가 부정원이 넷인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 표수는 무엇이어도 된다. $F \in S$가 [[smooth-projective-hypersurface|매끄러운]] $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하고 $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$로 쓴다. $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], $\mathbb{P}(U)$와 직선, 평면은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. $X_F$에 포함되는 $\mathbb{P}^3(k)$의 직선을 **$X_F$의 직선**이라 부른다. $F$가 매끄러우므로 $X_F$의 점 $p = [v]$마다 $\partial_1F(v), \dots, \partial_4F(v)$가 모두 $0$은 아니고, 매끄러운 사영 초곡면에서 정한 접평면
$$
\begin{aligned}
\mathbb{T}_p = \{&[x] \in \mathbb{P}^3(k) : \\
&\textstyle\sum_{j=1}^{4} x_j\,\partial_jF(v) = 0\}
\end{aligned}
$$
이 있다. $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]의 것이다.

**평면으로 제한한 식.** $H = \mathbb{P}(U)$가 $\mathbb{P}^3(k)$의 평면이고 $b = (b_1, b_2, b_3)$이 $U$의 기저일 때, $F$의 네 부정원에 $Xb_1 + Yb_2 + Zb_3$의 네 성분을 대입한 다항식을 $F_b \in k[X, Y, Z]$로 쓴다. 겹친 인수는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이다.

다음이 성립한다. $\ell$은 $X_F$의 직선이다.

1. (평면으로 자르기) $H$가 평면이고 $b$가 (위와 같은) 기저이면 $F_b \ne 0$이고 $F_b$는 겹친 인수를 갖지 않는다. $H$에 포함되는 $X_F$의 직선은 많아야 셋이다.
2. (한 점을 지나는 직선) $p \in X_F$이면, $p$를 지나는 $X_F$의 직선은 모두 접평면 $\mathbb{T}_p$에 포함되고 많아야 셋이다.
3. (직선을 품는 평면) $\ell$을 포함하는 평면 $H$ 가운데 $H \cap X_F$가 서로 다른 세 직선의 합집합인 것은 정확히 다섯이다. $\ell$을 포함하는 다른 평면에는 $\ell$ 말고는 $X_F$의 직선이 없다.
4. (만나는 직선) $\ell$과 다르고 $\ell$과 만나는 $X_F$의 직선은 정확히 열이다. (3)의 다섯 평면마다 그 가운데 둘이 들어 있다.
5. (판별식으로 찾기) $\ell$이 직선 $Z = W = 0$이라 하자. 그러면
   $$
   \begin{aligned}
   F = {}&AX^2 + BXY + CY^2 \\
   &+ DX + EY + G
   \end{aligned}
   $$
   이고, $A, B, C$는 $1$차, $D, E$는 $2$차, $G$는 $3$차 동차다항식인 $k[Z, W]$의 원소이다. 이 여섯은 하나로 정해진다.
   $$
   \begin{aligned}
   \Delta_F = {}&4ACG + BDE \\
   &- AE^2 - B^2G - CD^2
   \end{aligned}
   $$
   는 $k[Z, W]$의 $0$이 아닌 $5$차 동차다항식이고 [[binary-forms|영점]]이 정확히 다섯이며 그 중복도는 모두 $1$이다. (3)의 다섯 평면은 이 영점 $[s : t]$에 대한 평면 $tZ - sW = 0$이다.
:::

:::english
Let $k$ be an algebraically closed field and let $S = k[X, Y, Z, W]$ be a polynomial ring in four variables. The characteristic is arbitrary. Let $F \in S$ be a smooth homogeneous polynomial of degree $3$ and write $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$. The set $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology, and $\mathbb{P}(U)$, lines and planes are as in projective space over a field. A line of $\mathbb{P}^3(k)$ contained in $X_F$ is called a **line of $X_F$**. Since $F$ is smooth, for every point $p = [v]$ of $X_F$ the values $\partial_1F(v), \dots, \partial_4F(v)$ are not all $0$, and we have the tangent plane defined in smooth projective hypersurfaces,
$$
\begin{aligned}
\mathbb{T}_p = \{&[x] \in \mathbb{P}^3(k) : \\
&\textstyle\sum_{j=1}^{4} x_j\,\partial_jF(v) = 0\}.
\end{aligned}
$$
Here $\partial_j$ is as in formal partial derivatives.

**The restriction to a plane.** When $H = \mathbb{P}(U)$ is a plane of $\mathbb{P}^3(k)$ and $b = (b_1, b_2, b_3)$ is a basis of $U$, we write $F_b \in k[X, Y, Z]$ for the polynomial obtained by substituting the four components of $Xb_1 + Yb_2 + Zb_3$ for the four variables of $F$. Repeated factors are as in plane algebraic curves.

The following hold. Here $\ell$ is a line of $X_F$.

1. (Cutting with a plane) If $H$ is a plane and $b$ is a basis as above, then $F_b \ne 0$ and $F_b$ has no repeated factor. At most three lines of $X_F$ are contained in $H$.
2. (Lines through a point) If $p \in X_F$, then all lines of $X_F$ through $p$ are contained in the tangent plane $\mathbb{T}_p$, and there are at most three of them.
3. (Planes containing the line) Among the planes $H$ containing $\ell$ there are exactly five for which $H \cap X_F$ is the union of three distinct lines. Any other plane containing $\ell$ contains no line of $X_F$ besides $\ell$.
4. (Lines meeting the line) There are exactly ten lines of $X_F$ that are different from $\ell$ and meet $\ell$. Each of the five planes in (3) contains two of them.
5. (Finding them with the discriminant) Let $\ell$ be the line $Z = W = 0$. Then
   $$
   \begin{aligned}
   F = {}&AX^2 + BXY + CY^2 \\
   &+ DX + EY + G,
   \end{aligned}
   $$
   where $A, B, C$ are homogeneous of degree $1$, $D, E$ of degree $2$ and $G$ of degree $3$ in $k[Z, W]$. These six are unique. The polynomial
   $$
   \begin{aligned}
   \Delta_F = {}&4ACG + BDE \\
   &- AE^2 - B^2G - CD^2
   \end{aligned}
   $$
   is a nonzero homogeneous polynomial of degree $5$ in $k[Z, W]$, it has exactly five zeros, and all of them have multiplicity $1$. The five planes in (3) are the planes $tZ - sW = 0$ for these zeros $[s : t]$.
:::

## 직관

직선 $\ell$을 품는 평면은 $\ell$을 축으로 도는 책장처럼 한 바퀴 늘어서 있습니다. 책장 하나를 곡면과 겹치면 평면 위의 삼차곡선이 나옵니다. 이 곡선은 이미 $\ell$을 포함하므로, 삼차식에서 $\ell$의 일차식을 떼어 내면 이차곡선이 남습니다. 책장을 돌리면 이 이차곡선이 모양을 바꾸다가 어떤 책장에서는 두 직선으로 쪼개집니다. 바로 그때 $\ell$과 만나는 새 직선 둘이 나타납니다.

이차곡선이 두 직선으로 쪼개지는지는 [[discriminant-of-a-ternary-quadratic-form|판별식]] 하나로 알 수 있습니다. 책장의 방향을 $[s : t]$로 적으면 판별식은 $s$와 $t$의 $5$차 동차식입니다. 그래서 쪼개지는 책장은 중복도까지 세어 다섯입니다.

실제로 서로 다른 다섯이라는 것은 곡면이 매끄럽다는 데에서 나옵니다. 판별식의 영점이 겹치려면 어떤 계수 하나가 더 $0$이어야 하는데, 그 계수는 곡면의 한 점에서 편도함수의 값입니다. 매끄러우면 이 값이 $0$이 아닙니다.

## 증명

아래에서 [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]을 "초곡면 항목"이라 부릅니다. $k^4$의 표준기저를 $e_1, \dots, e_4$라 하고, $\partial_1, \dots, \partial_4$를 $\partial_X, \partial_Y, \partial_Z, \partial_W$로도 씁니다.

:::idea
(1)은 겹친 일차인수가 있으면 그 직선 위에 특이한 점이 생긴다는 것이다. (3)은 $\ell$을 품는 평면마다 이차식을 만들어 판별식을 평면의 방향의 다항식으로 본다. 영점 하나를 $W = 0$으로 옮기고 그 평면의 세 직선을 간단한 꼴로 놓으면, 판별식에서 $Z^4W$의 계수를 읽을 수 있다.
:::

:::hint
$W = 0$에서 $F = L^2M$이면 $F = L^2M + WQ$입니다. $L = W = Q = 0$인 점에서 편도함수를 계산해 보세요.
:::

:::hint
(5)에서 $W = 0$이 판별식의 영점이면, 그 평면의 세 직선은 $Z$, $L$, $L'$이고 둘씩은 서로 다릅니다. 셋이 한 점을 지나지 않으면 $XYZ$로, 한 점을 지나면 $cX(X + Z)Z$로 옮길 수 있습니다.
:::

:::hint
$F = XYZ + WQ$이면 $[0 : 0 : 1 : 0]$에서 $\partial_WF$만 $0$이 아닐 수 있습니다. 그 값은 $Q$의 어느 계수인가요?
:::

:::proof
**좌표를 바꾸기.** $g \in GL_4(k)$일 때, $F$의 네 부정원에 $g(X, Y, Z, W)$의 네 성분을 대입한 다항식 $F \circ g$를 생각하자(초곡면 항목의 것이다). 그 항목의 (5)의 (i)에 의해 모든 $v \in k^4$에서 $(F \circ g)(v) = F(gv)$이고, $g$가 정하는 사영변환은 $X_{F \circ g}$를 $X_F$로 옮긴다. 이것은 직선을 직선으로, 평면을 평면으로 옮긴다([[projective-space-over-a-field|체 위의 사영공간]]의 (5)의 (iii)). 초곡면 항목의 (5)의 (ii)에 의해 $F \circ g$도 매끄럽다. 그러므로 (1)–(4)를 보일 때 $F$를 $F \circ g$로 바꾸어도 된다.

**평면의 직선.** $H = \mathbb{P}(U)$와 $b$가 진술과 같다고 하자. $c \in k^3$에서 $F_b(c) = F(c_1b_1 + c_2b_2 + c_3b_3)$이다. $[c]$를 $[c_1b_1 + c_2b_2 + c_3b_3]$으로 보내는 함수는 $\mathbb{P}^2(k)$에서 $H$로 가는 전단사이고(체 위의 사영공간의 (4)의 (ii)) $\mathbf{Z}_{\mathbb{P}}(F_b)$를 $H \cap X_F$로 옮긴다. 단사인 선형사상이 부분공간의 차원을 지키므로 $\mathbb{P}^2(k)$의 직선은 $H$에 포함되는 직선과 하나씩 짝지어진다. $F_b \ne 0$이면, [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에 의해($k$는 무한집합이다. 대수적으로 닫힌 체의 (4)) $H$의 직선이 $X_F$에 포함되는 것은 정확히 대응하는 $\mathbb{P}^2(k)$의 직선의 식이 $F_b$를 나눌 때이다.

**(1)** $U$의 기저 $b$를 $k^4$의 기저 $b_1, b_2, b_3, b_4$로 늘리고([[basis-extension-over-a-field|체 위의 기저의 확장]]의 (2)) $e_i$를 $b_i$로 보내는 $g$를 잡자. $F$를 $F \circ g$로 바꾸면 $H$는 평면 $W = 0$이고 $F_b = F(X, Y, Z, 0)$이다. 이것을 $C$라 하자. $F - C$의 단항식에는 모두 $W$가 나타나므로 $2$차 동차다항식 $Q \in S$가 있어 $F = C + WQ$이다.

$C = 0$이면 $F = WQ$이고, $W$와 $Q$는 차수가 $1$ 이상이므로 $F$는 기약이 아니다. 이것은 초곡면 항목의 (2)의 (i)에 어긋난다.

$C \ne 0$이 겹친 인수를 갖는다고 하자. $C$가 $3$차이므로 $C = L^2M$이고 $L$, $M$은 $k[X, Y, Z]$의 $1$차 동차다항식이다([[homogenization|동차화]]의 (4)). [[intersections-in-projective-space|사영공간에서의 교집합]]의 (2)의 (i)에 의해 $L$, $W$, $Q$는 $\mathbb{P}^3(k)$에 공통 영점 $[v]$를 갖는다. $F(v) = 0$이고, [[formal-partial-derivatives|형식적 편도함수]]의 (1), (2)에 의해 모든 $j$에서
$$
\begin{aligned}
\partial_jF = {}&2LM\,\partial_jL + L^2\,\partial_jM \\
&+ Q\,\partial_jW + W\,\partial_jQ
\end{aligned}
$$
이므로 $\partial_jF(v) = 0$이다. $F$가 매끄럽다는 것에 어긋난다.

$H$의 서로 다른 직선의 식은 서로 상수배가 아닌 기약원이다([[plane-algebraic-curve|사영평면의 대수곡선]]의 (2)). $H$에 포함되는 $X_F$의 서로 다른 직선이 $r$개이면 그 식의 곱이 $3$차인 $F_b$를 나누므로(같은 항목의 (3)의 (ii)) $r \le 3$이다.

**(2)** 초곡면 항목의 (3)의 (ii)에 의해, $p$를 지나는 $X_F$의 직선은 모두 $\mathbb{T}_p$에 포함된다. (1)에 의해 이런 직선은 많아야 셋이다.

**(5)와 (3)** 체 위의 사영공간의 (5)의 (iii)으로 $\ell$을 $Z = W = 0$으로 옮긴다. $F$를 $X$와 $Y$에 대하여 정리하자. $F(X, Y, 0, 0)$은 $\ell$ 위에서 $0$이므로 영다항식이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0인 다항식]]의 (3)). 곧 $X$와 $Y$만으로 된 단항식은 $F$에 나타나지 않는다. 그래서 $F$는 (5)의 꼴로 하나로 쓰인다. $R = k[Z, W]$라 하고, 부정원이 $X, Y, T$인 $R[X, Y, T]$의 이차식
$$
\begin{aligned}
q_F = {}&AX^2 + BXY + CY^2 \\
&+ DXT + EYT + GT^2
\end{aligned}
$$
을 생각하자. [[discriminant-of-a-ternary-quadratic-form|삼변수 이차식의 판별식]]의 셋째 부정원을 $T$로 쓴 것이고, $\Delta_F = \Delta(q_F)$이다. $\Delta_F$의 다섯 항은 저마다 $5$차 동차다항식이므로 $\Delta_F$는 $0$이거나 $5$차이다.

*평면마다의 이차식.* $\ell$을 포함하는 평면은 $[s : t] \in \mathbb{P}^1(k)$에 대한 $tZ - sW = 0$ 꼴이고 서로 다른 점에는 서로 다른 평면이 대응한다. 이 평면을 $H_{[s:t]}$로 쓰자. $b = (e_1, e_2, se_3 + te_4)$는 $H_{[s:t]}$를 정하는 부분공간의 기저이다. $F_b$의 셋째 부정원을 $T$로 쓰면, $A, B, C$는 $1$차, $D, E$는 $2$차, $G$는 $3$차이므로
$$
F_b = F(X, Y, sT, tT) = T \cdot q_{s,t}
$$
이고, $q_{s,t} \in k[X, Y, T]$는 $q_F$의 계수에 $(s, t)$를 대입한 이차식이다. $\ell$에 대응하는 직선의 식은 $T$이다. (1)에 의해 $q_{s,t} \ne 0$이다. 판별식 항목의 (1)의 (ii)에 의해 $\Delta(q_{s,t}) = \Delta_F(s, t)$이고, 그 항목의 (5)의 (i)에 의해 $q_{s,t}$가 일차식 둘의 곱인 것은 정확히 $\Delta_F(s, t) = 0$일 때이다.

$\Delta_F(s, t) = 0$이면 $F_b$는 일차식 셋의 곱이고, (1)에 의해 셋은 서로 상수배가 아니다. 따라서 $H_{[s:t]} \cap X_F$는 $\ell$과 다른 두 직선, 곧 서로 다른 세 직선의 합집합이다. 거꾸로 $H_{[s:t]}$에 $\ell$과 다른 $X_F$의 직선이 있으면, 그 식 $L$은 $T$의 상수배가 아닌 기약원이고 $T \cdot q_{s,t}$를 나누므로 $q_{s,t}$를 나눈다. $q_{s,t}$는 일차식 둘의 곱이 되어 $\Delta_F(s, t) = 0$이다. 그러므로
$$
\begin{aligned}
&\Delta_F(s, t) = 0 \text{인 것은 정확히} \\
&H_{[s:t]} \cap X_F \text{가 서로 다른} \\
&\text{세 직선의 합집합일 때}
\end{aligned}
$$
이고, 그렇지 않은 $H_{[s:t]}$에는 $\ell$ 말고는 $X_F$의 직선이 없다. 이제 $\Delta_F$가 $0$이 아니고 영점이 정확히 다섯임을 보이면 (3)과 (5)가 모두 나온다.

*$\ell$을 지키는 좌표변환.* $\alpha, \beta, \gamma, \delta \in k$, $\alpha\delta - \beta\gamma \ne 0$이고 $u, u' \in R$이 $1$차 동차다항식이며 $N \in GL_2(k)$라 하자. $X$, $Y$를
$$
\begin{aligned}
&\alpha X + \beta Y + u, \\
&\gamma X + \delta Y + u'
\end{aligned}
$$
으로, $(Z, W)$를 $N(Z, W)$의 두 성분으로 보내는 대입은 가역행렬 $g \in GL_4(k)$가 주는 $F \circ g$이고, $g$는 $\ell$을 $\ell$로 옮긴다. $\varphi : R \to R$가 $N$을 대입하는 환 준동형이라 하고
$$
M = \begin{pmatrix} \alpha & \beta & u \\ \gamma & \delta & u' \\ 0 & 0 & 1 \end{pmatrix} \in M_{3 \times 3}(R)
$$
라 하자. $q_F$의 계수를 $\varphi$로 옮긴 이차식을 $q_F^{\varphi}$라 하면
$$
q_{F \circ g} = q_F^{\varphi} \circ M
$$
이다. 양쪽 모두 $X, Y, T$의 $2$차 동차다항식이고, $T = 1$로 두면 양쪽 모두 $F \circ g$가 되기 때문이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (5)의 (ii)에 의해 $2$차 동차다항식의 계수는 $T = 1$로 둔 다항식에서 읽을 수 있다). $\det M = \alpha\delta - \beta\gamma$이므로 판별식 항목의 (1)의 (ii)와 (2)에 의해
$$
\Delta_{F \circ g} = (\alpha\delta - \beta\gamma)^2\,(\Delta_F \circ N)
$$
이다. 따라서 $\Delta_{F \circ g} = 0$인 것은 정확히 $\Delta_F = 0$일 때이고, $0$이 아니면 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (3)의 (i), (ii)에 의해 점 $p \in \mathbb{P}^1(k)$마다 $\Delta_{F \circ g}$에서 $p$의 중복도는 $\Delta_F$에서 $Np$의 중복도와 같다.

*영점 하나를 옮기기.* $\Delta_F(s, t) = 0$이라 하자. $N(1, 0) = (s, t)$인 $N \in GL_2(k)$로 좌표를 바꾸어 $[s : t] = [1 : 0]$이라 해도 된다. 이 점의 평면은 $W = 0$이고, 위에서 본 것에 의해
$$
F(X, Y, Z, 0) = Z\,L\,L'
$$
이며 $Z, L, L'$은 $k[X, Y, Z]$의 $1$차 동차다항식으로 둘씩 상수배가 아니다. $Z$는 $\ell$의 식이다. $L$과 $L'$은 $Z$의 상수배가 아니므로 저마다 $X$나 $Y$가 나타난다. 두 경우로 나눈다.

(가) *$Z, L, L'$이 일차독립일 때.* 세 직선이 한 점을 지나지 않는 경우이다. $L$과 $L'$에서 $Z$의 항을 뺀 두 식은 일차독립이다. 그래서 $X, Y$를 $L, L'$로 보내고 $Z, W$를 그대로 두는 대입은 위와 같은 꼴의 좌표변환이고, 그 역도 그렇다. 역을 쓰면 $F(X, Y, Z, 0) = XYZ$가 되고
$$
F = XYZ + WQ
$$
이다. $e_3$에서 $F$의 값은 $0$이고, $XYZ$의 편도함수도 모두 $0$이다. $\partial_j(WQ)$의 $e_3$에서의 값은 $j = 4$일 때 $Q(e_3)$이고 다른 $j$에서는 $0$이다. $F$가 매끄러우므로 $Q$의 $Z^2$의 계수 $g_0 = Q(e_3)$은 $0$이 아니다. $WQ$의 모든 단항식에 $W$가 나타나므로, $R$에서 $W^2$으로 나누어지는 항을 $\cdots$로 적으면
$$
\begin{aligned}
&B = Z + b_1W, \\
&G = g_0Z^2W + \cdots
\end{aligned}
$$
이고($b_1 \in k$) $A, C, D, E$는 $W$의 배수이다. 그러므로 $4ACG$, $BDE$, $AE^2$, $CD^2$은 $W^2$의 배수이고
$$
\begin{aligned}
\Delta_F &= -B^2G + \cdots \\
&= -g_0Z^4W + \cdots
\end{aligned}
$$
이다.

(나) *$Z, L, L'$이 일차종속일 때.* 세 직선이 한 점을 지나는 경우이다. $Z$와 $L$은 일차독립이므로 $L' = \lambda L + \mu Z$인 $\lambda, \mu \in k$가 있다. $L'$이 $Z$의 상수배도 $L$의 상수배도 아니므로 $\lambda \ne 0$, $\mu \ne 0$이다. $L_1 = \lambda\mu^{-1}L$이라 하면 $L = \lambda^{-1}\mu L_1$이고 $L' = \mu(L_1 + Z)$이므로
$$
\begin{aligned}
&Z\,L\,L' = c\,L_1(L_1 + Z)Z, \\
&c = \lambda^{-1}\mu^2 \ne 0
\end{aligned}
$$
이다. $L_1$에는 $X$나 $Y$가 나타나므로, $X$를 $L_1$로, $Y$를 $X$나 $Y$ 가운데 알맞은 것으로 보내고 $Z, W$를 그대로 두는 좌표변환이 있다. 그 역을 쓰면
$$
F = cX(X + Z)Z + WQ
$$
가 된다. $cX(X + Z)Z = c(X^2Z + XZ^2)$의 $X$에 대한 편도함수는 $c(2XZ + Z^2)$이고 $Z$에 대한 편도함수는 $c(X^2 + 2XZ)$이므로, $e_2$에서 값과 편도함수가 모두 $0$이다. (가)와 같은 까닭으로 $Q$의 $Y^2$의 계수 $c_0 = Q(e_2)$는 $0$이 아니다. 이제
$$
\begin{aligned}
&A = cZ + a_1W, \quad C = c_0W, \\
&D = cZ^2 + d_1W
\end{aligned}
$$
이고($a_1 \in k$, $d_1 \in R$) $B$, $E$, $G$는 $W$의 배수이다. 그러므로 $4ACG$, $BDE$, $AE^2$, $B^2G$는 $W^2$의 배수이고
$$
\begin{aligned}
\Delta_F &= -CD^2 + \cdots \\
&= -c_0c^2Z^4W + \cdots
\end{aligned}
$$
이다.

두 경우 모두 $Z^4W$의 계수가 $0$이 아니다. 따라서 $\Delta_F \ne 0$이다. 또 $\Delta_F = W\,\Delta'$이고 $\Delta'(1, 0) \ne 0$이므로 $[1 : 0]$의 중복도는 $1$이다. 이 계산에는 표수에 대한 조건이 쓰이지 않았다.

*영점은 다섯이다.* 지금까지 보인 것은, $\Delta_F$의 값이 $0$인 점이 하나라도 있으면 $\Delta_F \ne 0$이고 그 점의 중복도가 $1$이라는 것이다. $\Delta_F$가 영다항식이면 모든 점에서 값이 $0$이므로 $\Delta_F \ne 0$이 되어 모순이다. 따라서 $\Delta_F$는 $0$이 아닌 $5$차 동차다항식이다. $k$가 대수적으로 닫혀 있으므로 영점의 중복도의 합은 $5$이다. $\Delta_F$의 $Z$에 부정원을, $W$에 $1$을 대입한 다항식의 차수를 $e$라 하면, [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (7)에 의해 $[1 : 0]$의 중복도는 $5 - e$이고, 이 다항식은 일차식 $e$개와 상수의 곱이므로(대수적으로 닫힌 체의 (1)) 나머지 점의 중복도의 합은 $e$이다. 영점의 중복도는 모두 $1$이므로 영점은 정확히 다섯이다. 이것으로 (5)와 (3)이 증명되었다.

**(4)** $m$이 $\ell$과 다르고 $\ell$과 만나는 $X_F$의 직선이라 하자. $\ell = \mathbb{P}(U_1)$, $m = \mathbb{P}(U_2)$로 쓰면 $\dim_k(U_1 \cap U_2) = 1$이므로 $U_1$과 $U_2$를 포함하는 $3$차원 부분공간이 정확히 하나 있다. 곧 $\ell$과 $m$을 모두 포함하는 평면이 정확히 하나 있고, (3)에 의해 이것은 다섯 평면 가운데 하나이다. 거꾸로 다섯 평면마다 $\ell$과 다른 $X_F$의 직선이 정확히 둘 있고, 한 평면의 두 직선은 만나므로(체 위의 사영공간의 (4)의 (iii)) 이 둘은 $\ell$과 만난다. 한 직선이 다섯 평면 가운데 둘에 들어 있을 수는 없으므로 $\ell$과 만나는 다른 직선은 $5 \cdot 2 = 10$개이다.
:::

## 예시와 반례

:::example[세제곱의 합]
$k$의 [[characteristic-of-a-ring|표수]]가 $3$이 아니라고 합시다. 직선 $X + Y = Z + W = 0$을 품는 $X^3 + Y^3 + Z^3 + W^3$에서, $X + Y$를 새 $Z$로, $Z + W$를 새 $W$로, 처음의 $Z$를 새 $Y$로 쓰고 $X$를 그대로 두면
$$
\begin{aligned}
F = {}&3ZX^2 + 3WY^2 \\
&- 3Z^2X - 3W^2Y \\
&+ Z^3 + W^3
\end{aligned}
$$
이 됩니다. $A = 3Z$, $B = 0$, $C = 3W$, $D = -3Z^2$, $E = -3W^2$, $G = Z^3 + W^3$이므로
$$
\begin{aligned}
\Delta_F &= 36ZW(Z^3 + W^3) \\
&\quad - 27ZW^4 - 27Z^4W \\
&= 9ZW(Z^3 + W^3)
\end{aligned}
$$
입니다. $Z^3 + W^3$은 서로 다른 일차식 셋의 곱이므로 영점은 정말로 다섯입니다. 영점 $[1 : 0]$의 평면에서 남은 이차식은 $3X^2 - 3XT + T^2$이고 $Y$가 나타나지 않습니다. 이것이 정하는 두 직선과 $\ell$은 한 점을 지납니다. 증명의 (나)에 해당하는 평면입니다.
:::

:::counterexample[매끄럽지 않으면 다섯 평면이 없을 수 있다]
$F = XYZ - W^3$은 $[1 : 0 : 0 : 0]$에서 편도함수가 모두 $0$이므로 매끄럽지 않습니다. 이 곡면은 직선 $X = W = 0$을 품습니다. 이 직선을 포함하는 평면은 $W = 0$과, $c \in k$에 대한 $X = cW$입니다. $W = 0$에서는 $XYZ$이므로 세 직선이 나옵니다. $X = cW$에서는 $W(cYZ - W^2)$이고, $c \ne 0$이면 $cYZ - W^2$은 판별식이 $c^2$이어서 일차식의 곱이 아니며 $c = 0$이면 $-W^3$입니다. 그래서 서로 다른 세 직선이 나오는 평면은 하나뿐이고, $X = 0$에서는 세 직선이 하나로 겹칩니다.
:::

:::counterexample[실수체 위에서는 다섯 평면이 다 보이지 않을 수 있다]
위의 $F$를 $\mathbb{R}$ 위에서 봅시다. $9ZW(Z^3 + W^3)$의 $\mathbb{P}^1(\mathbb{R})$ 안의 영점은 $[1 : 0]$, $[0 : 1]$, $[1 : -1]$의 셋입니다. $[1 : 0]$에서 남은 이차식 $3X^2 - 3XT + T^2$은 실수 계수의 일차식으로 쪼개지지 않고 $[0 : 1]$에서도 그렇습니다. 실수 계수로 쪼개지는 것은 $[1 : -1]$의 $3(X + Y)(X - Y - T)$뿐입니다.
:::

## 확인 질문

:::check[세 직선이 한 점을 지나는 평면에서는 판별식의 영점이 겹치나?]
겹치지 않습니다. 증명의 (나)가 그 경우이고, $Z^4W$의 계수가 $-c_0c^2$으로 $0$이 아닙니다. 세 직선이 한 점을 지나는 것은 판별식의 중복도에 나타나지 않습니다. 중복도가 올라가려면 곡면이 특이해야 합니다.
:::

:::check[표수가 2 이면 4ACG 가 사라진다. 그래도 증명이 되나?]
됩니다. 두 경우에서 쓴 항은 $-B^2G$와 $-CD^2$이고 둘 다 계수가 $-1$입니다. $4ACG$는 어느 경우에나 $W^2$의 배수여서 $Z^4W$의 계수에 들어가지 않았습니다. 이차식이 두 일차식의 곱인지를 판별식으로 알 수 있다는 것도 표수 $2$에서 성립하는 꼴로 이미 보였습니다.
:::
