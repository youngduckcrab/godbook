---
title: 쌍곡 직선
title_en: Hyperbolic Lines
aliases: [쌍곡 직선, 이상점, hyperbolic line, ideal point, points at infinity of the hyperbolic plane]
kind: definition
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "상반평면의 쌍곡 직선을 절댓값의 제곱과 실수부와 상수의 일차식이 0 이 되는 점 전체로 정의한다. 이것은 세로 반직선이거나 중심이 실수인 반원이다. 서로 다른 두 점을 지나는 쌍곡 직선은 하나이고, 쌍곡 직선마다 상반평면 밖의 이상점이 둘 있다. 일차분수변환은 쌍곡 직선을 쌍곡 직선으로 보낸다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, cross-product, complex-number, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, compact-space, open-set-in-metric-space, upper-half-plane, extended-complex-plane, moebius-transformation, half-plane-automorphisms, hyperbolic-cosine-and-sine, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology]
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A The conformal disc model, Hyperbolic lines, p.92, 12.1 Exercise, 12.2 Exercise, p.92; D Axioms, 12.20 Claim, p.101; 11 Neutral plane, D Proving that something cannot be proved, 공리 h-V, p.88"
    checked: original
    note: "출처는 원판 모형에서 단위원과 직교하는 원이나 직선의 원판 안의 부분을 'hyperbolic lines or h-lines' 라 부르고, 그 원이 단위원과 만나는 두 점을 'ideal points' 라 하며 이상점은 h-line 에 들지 않는다고 적는다. 서로 다른 두 h-point 를 지나는 h-line 이 하나라는 것도 적는다. 연습문제 12.1 은 이상점 둘이, 12.2 는 이상점 하나와 점 하나가 h-line 을 정한다는 것이다. (3), (5)의 (ii), (iii)과 같다. 12.20 은 h-line 과 그 밖의 h-point 에 대하여 그 점을 지나고 h-line 과 만나지 않는 h-line 이 적어도 둘 있다는 것이고, p.88 의 공리 h-V 를 원판에서 확인한 것이다. 반례 '한 직선과 만나지 않으며 한 점을 지나는 직선이 여럿인 예'가 이것의 한 예이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.92–93, p.95; Exercises 3.2 의 12(c), 14(b), 14(c), p.99"
    checked: original
    note: "출처는 상반평면의 측지선이 세로 반직선과 u축에 중심을 둔 반원임을 미분방정식으로 구하고, 서로 다른 두 점을 지나는 것이 하나뿐임을 두 점의 수직이등분선으로 보인다. (1), (3)과 같은 집합이다. u축의 점은 'virtual' 한 무한원점으로 생각할 만하다고 적고(p.93), 일차분수변환이 이 집합들을 서로 옮긴다고 적는다(p.95). 그 근거는 연습문제 12(c)와 14(b), (c)이고 (6)의 (i)에 해당한다. p.95 는 직선과 그 밖의 점에 대하여 그 점을 지나고 직선과 만나지 않는 직선이 무수히 많다고도 적는데, 반례 '한 직선과 만나지 않으며 한 점을 지나는 직선이 여럿인 예'와 통한다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Remark 2.1.14 와 그 앞 문장, p.49; 2.1.8 The half-space model, Proposition 2.1.22, p.53–54; 2.2.4 Incident, parallel, and ultraparallel subspaces, 첫 문단들, p.60"
    checked: original
    note: "출처는 반공간 모형의 부분공간이 경계와 직교하는 평면과 구라는 것을 보인다. 차원이 2 이고 부분공간의 차원이 1 이면 (1)의 두 꼴이다. 2.1.5 는 두 점을 지나는 직선이 하나라는 것을 쉽게 보일 수 있다고만 적는다. 2.1.14 는 직선 밖의 점을 지나고 그 직선과 만나지 않는 직선이 H² 에 무한히 많다고 적는다. 2.2.4 는 직선의 경계가 서로 다른 두 점이고, 무한원의 서로 다른 두 점이 직선 하나의 끝점이 된다고 적는다. (5)의 (i), (ii)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 함수 $h_A$와 $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]]의 것이다. $\mathbb{P}^1(\mathbb{C})$와 $\jmath(z) = [z : 1]$, 점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]], 행렬 $N$이 점 $P$를 보내는 점 $NP$는 [[moebius-transformation|뫼비우스 변환]]의 것이다. $\mathbb{R}^3$의 외적 $\times$는 [[cross-product|외적]]의 것이다.

**쌍곡 직선.** $a$, $b$, $c$가 $b^2 - 4ac > 0$인 실수일 때 집합
$$
\begin{aligned}
\{z \in \mathfrak{H} :\ &a|z|^2 + b\operatorname{Re} z \\
&+ c = 0\}
\end{aligned}
$$
을 **계수가 $(a, b, c)$인 쌍곡 직선**(hyperbolic line)이라 한다. 어떤 $(a, b, c)$에 대한 이런 집합을 쌍곡 직선이라 한다. 계수가 $(0, 1, 0)$인 쌍곡 직선 $\{it : 0 < t\}$를 **허수축**이라 부른다($i$는 허수단위, $t$는 실수).

**이상점.** $\mathbb{P}^1(\mathbb{C})$의 부분집합
$$
\partial_\infty\mathfrak{H} = \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}
$$
의 원소를 $\mathfrak{H}$의 **이상점**(ideal point)이라 한다. 이상점은 $\mathfrak{H}$의 점이 아니다. $s$, $t$가 둘 다 $0$은 아닌 실수이면 $[s : t]$는 이상점이고, 이상점은 모두 이렇게 적힌다. 계수가 $(a, b, c)$인 쌍곡 직선의 **이상점**은 $as^2 + bst + ct^2 = 0$인 이상점 $[s : t]$이다. 이 조건은 대표 $(s, t)$를 고르는 것과 무관하고, 아래 (2)에 의해 계수를 고르는 것과도 무관하다.

다음이 성립한다.

1. (**세로 반직선과 반원**) 계수가 $(a, b, c)$인 쌍곡 직선은 $a = 0$이면 $b \ne 0$이고
   $$
   \Bigl\{z \in \mathfrak{H} : \operatorname{Re} z = -\frac{c}{b}\Bigr\}
   $$
   이며, $a \ne 0$이면
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : |z - m| = R\}, \\
   &m = -\frac{b}{2a}, \quad R = \frac{\sqrt{b^2 - 4ac}}{2|a|}
   \end{aligned}
   $$
   이다. 거꾸로 $x_0$, $m$이 실수이고 $R$이 양의 실수이면 $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$은 계수가 $(0, 1, -x_0)$인, $\{z \in \mathfrak{H} : |z - m| = R\}$은 계수가 $(1, -2m, m^2 - R^2)$인 쌍곡 직선이다. 앞의 꼴을 **세로 쌍곡 직선**, 뒤의 꼴을 **반원인 쌍곡 직선**이라 부른다. 쌍곡 직선은 무한집합이고 $\mathfrak{H}$에서 닫힌집합이며 콤팩트가 아니다.
2. (계수) 계수가 $(a, b, c)$인 쌍곡 직선과 계수가 $(a', b', c')$인 쌍곡 직선이 같은 것은 정확히 $(a', b', c') = k(a, b, c)$인 실수 $k \ne 0$이 있을 때이다.
3. (**두 점을 지나는 쌍곡 직선**) $z$, $w$가 $\mathfrak{H}$의 서로 다른 점이면 $z$와 $w$를 모두 원소로 갖는 쌍곡 직선은 정확히 하나이다. 그 계수로
   $$
   \begin{aligned}
   (a, b, c) = {}&(|z|^2, \operatorname{Re} z, 1) \\
   &\times (|w|^2, \operatorname{Re} w, 1)
   \end{aligned}
   $$
   를 쓸 수 있다. 곧
   $$
   \begin{aligned}
   a &= \operatorname{Re} z - \operatorname{Re} w, \\
   b &= |w|^2 - |z|^2, \\
   c &= |z|^2\operatorname{Re} w - |w|^2\operatorname{Re} z
   \end{aligned}
   $$
   이고, 이때
   $$
   \begin{aligned}
   &b^2 - 4ac \\
   &\quad = 4(\operatorname{Im} z\operatorname{Im} w)^2 \\
   &\qquad \bigl(\sinh d_{\mathfrak{H}}(z, w)\bigr)^2
   \end{aligned}
   $$
   이다.
4. (두 쌍곡 직선의 만남) 서로 다른 두 쌍곡 직선의 교집합은 공집합이거나 한 점이다.
5. (이상점)
   - (i) 쌍곡 직선의 이상점은 정확히 둘이다. $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$의 이상점은 $\jmath(x_0)$과 $[1 : 0]$이고, $\{z \in \mathfrak{H} : |z - m| = R\}$의 이상점은 $\jmath(m - R)$과 $\jmath(m + R)$이다. 허수축의 이상점은 $\jmath(0)$과 $[1 : 0]$이다.
   - (ii) $P$, $Q$가 서로 다른 이상점이면 $P$와 $Q$를 이상점으로 갖는 쌍곡 직선은 정확히 하나이다.
   - (iii) $z \in \mathfrak{H}$이고 $P$가 이상점이면, $z$를 원소로 갖고 $P$를 이상점으로 갖는 쌍곡 직선은 정확히 하나이다.
6. (**등거리사상으로 옮기기**) $A$의 성분이 실수이고 $\det A > 0$이며 $L$이 쌍곡 직선이라 하자.
   - (i) $h_A(L)$은 쌍곡 직선이다. $P$가 이상점이면 $AP$도 이상점이고, $L$의 이상점이 $P$, $Q$이면 $h_A(L)$의 이상점은 $AP$, $AQ$이다.
   - (ii) $L$의 계수가 $(a, b, c)$이면 $\operatorname{ref}_0(L)$은 계수가 $(a, -b, c)$인 쌍곡 직선이다. $L$의 이상점이 $[s : t]$와 $[s' : t']$이면 $\operatorname{ref}_0(L)$의 이상점은 $[-s : t]$와 $[-s' : t']$이다($s$, $t$, $s'$, $t'$은 실수).
   - (iii) $L'$도 쌍곡 직선이고 $z \in L$, $z' \in L'$이면 $h_B(L) = L'$이고 $h_B(z) = z'$인 $B \in SL_2(\mathbb{R})$가 있다. 특히 쌍곡 직선은 모두 어떤 $h_B$에 의해 허수축으로 옮겨지고, 이때 $L$의 점 하나가 가는 곳을 $i$로 할 수 있다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the hyperbolic distance $d_{\mathfrak{H}}$, the functions $h_A$ and $\operatorname{ref}_0$, the set $\mathbb{P}^1(\mathbb{C})$ with $\jmath(z) = [z : 1]$ and the point $[1 : 0]$, the point $NP$ to which a matrix $N$ sends a point $P$, and the cross product $\times$ of $\mathbb{R}^3$ are those of their entries.

**Hyperbolic lines.** For real numbers $a$, $b$, $c$ with $b^2 - 4ac > 0$, the set
$$
\begin{aligned}
\{z \in \mathfrak{H} :\ &a|z|^2 + b\operatorname{Re} z \\
&+ c = 0\}
\end{aligned}
$$
is called the **hyperbolic line with coefficients $(a, b, c)$**. A set of this form for some $(a, b, c)$ is called a hyperbolic line. The hyperbolic line $\{it : 0 < t\}$ with coefficients $(0, 1, 0)$ is called the **imaginary axis** ($i$ is the imaginary unit and $t$ is real).

**Ideal points.** The elements of the subset
$$
\partial_\infty\mathfrak{H} = \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}
$$
of $\mathbb{P}^1(\mathbb{C})$ are called the **ideal points** of $\mathfrak{H}$. An ideal point is not a point of $\mathfrak{H}$. If $s$, $t$ are real numbers that are not both $0$, then $[s : t]$ is an ideal point, and every ideal point is of this form. The **ideal points** of the hyperbolic line with coefficients $(a, b, c)$ are the ideal points $[s : t]$ with $as^2 + bst + ct^2 = 0$. This condition does not depend on the representative $(s, t)$ and, by (2) below, not on the choice of coefficients.

The following hold.

1. (**Vertical half-lines and semicircles**) If $a = 0$, then $b \ne 0$ and the hyperbolic line with coefficients $(a, b, c)$ is
   $$
   \Bigl\{z \in \mathfrak{H} : \operatorname{Re} z = -\frac{c}{b}\Bigr\};
   $$
   if $a \ne 0$, it is
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : |z - m| = R\}, \\
   &m = -\frac{b}{2a}, \quad R = \frac{\sqrt{b^2 - 4ac}}{2|a|}.
   \end{aligned}
   $$
   Conversely, if $x_0$, $m$ are real numbers and $R$ is a positive real number, then $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$ is the hyperbolic line with coefficients $(0, 1, -x_0)$ and $\{z \in \mathfrak{H} : |z - m| = R\}$ is the one with coefficients $(1, -2m, m^2 - R^2)$. The former are called **vertical hyperbolic lines** and the latter **semicircular hyperbolic lines**. A hyperbolic line is an infinite set, is closed in $\mathfrak{H}$, and is not compact.
2. (Coefficients) The hyperbolic lines with coefficients $(a, b, c)$ and $(a', b', c')$ are equal if and only if $(a', b', c') = k(a, b, c)$ for some real number $k \ne 0$.
3. (**The hyperbolic line through two points**) If $z$, $w$ are distinct points of $\mathfrak{H}$, there is exactly one hyperbolic line containing both $z$ and $w$. As its coefficients we may take
   $$
   \begin{aligned}
   (a, b, c) = {}&(|z|^2, \operatorname{Re} z, 1) \\
   &\times (|w|^2, \operatorname{Re} w, 1),
   \end{aligned}
   $$
   that is,
   $$
   \begin{aligned}
   a &= \operatorname{Re} z - \operatorname{Re} w, \\
   b &= |w|^2 - |z|^2, \\
   c &= |z|^2\operatorname{Re} w - |w|^2\operatorname{Re} z,
   \end{aligned}
   $$
   and then
   $$
   \begin{aligned}
   &b^2 - 4ac \\
   &\quad = 4(\operatorname{Im} z\operatorname{Im} w)^2 \\
   &\qquad \bigl(\sinh d_{\mathfrak{H}}(z, w)\bigr)^2.
   \end{aligned}
   $$
4. (Two hyperbolic lines) The intersection of two distinct hyperbolic lines is empty or a single point.
5. (Ideal points)
   - (i) A hyperbolic line has exactly two ideal points. Those of $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$ are $\jmath(x_0)$ and $[1 : 0]$, and those of $\{z \in \mathfrak{H} : |z - m| = R\}$ are $\jmath(m - R)$ and $\jmath(m + R)$. The ideal points of the imaginary axis are $\jmath(0)$ and $[1 : 0]$.
   - (ii) If $P$, $Q$ are distinct ideal points, there is exactly one hyperbolic line having $P$ and $Q$ as ideal points.
   - (iii) If $z \in \mathfrak{H}$ and $P$ is an ideal point, there is exactly one hyperbolic line containing $z$ and having $P$ as an ideal point.
6. (**Moving by isometries**) Let $A$ be a real matrix with $\det A > 0$ and $L$ a hyperbolic line.
   - (i) $h_A(L)$ is a hyperbolic line. If $P$ is an ideal point, so is $AP$, and if the ideal points of $L$ are $P$, $Q$, those of $h_A(L)$ are $AP$, $AQ$.
   - (ii) If $L$ has coefficients $(a, b, c)$, then $\operatorname{ref}_0(L)$ is the hyperbolic line with coefficients $(a, -b, c)$. If the ideal points of $L$ are $[s : t]$ and $[s' : t']$, those of $\operatorname{ref}_0(L)$ are $[-s : t]$ and $[-s' : t']$ ($s$, $t$, $s'$, $t'$ real).
   - (iii) If $L'$ is also a hyperbolic line, $z \in L$ and $z' \in L'$, there is $B \in SL_2(\mathbb{R})$ with $h_B(L) = L'$ and $h_B(z) = z'$. In particular every hyperbolic line is moved to the imaginary axis by some $h_B$, and the image of one point of $L$ can be prescribed to be $i$.
:::

## 직관

상반평면에서 가장 짧은 길을 그리면 실수축에서 멀어지려는 성질 때문에 위로 볼록해집니다. 그 모양이 중심이 실수축에 놓인 반원이고, 두 점이 위아래로 나란하면 세로 반직선이 됩니다. 이 항목은 가장 짧다는 말을 쓰지 않고 집합부터 정합니다.

두 모양을 따로 다루면 증명마다 경우를 나누어야 합니다. 그래서 $|z|^2$, $\operatorname{Re} z$, $1$의 일차식 하나로 묶었습니다. $|z|^2$의 계수가 $0$이면 세로 반직선, 아니면 반원입니다. 이렇게 보면 점 $z$는 세 수의 묶음 $(|z|^2, \operatorname{Re} z, 1)$이 되고, 직선은 그 묶음에 대한 일차방정식 하나가 됩니다. 두 점을 지나는 직선을 찾는 일은 두 벡터에 모두 수직인 벡터를 찾는 일이고, 답은 외적입니다.

세로 반직선의 아래끝과 반원의 양 끝은 실수축에 닿지만 상반평면의 점이 아닙니다. 세로 반직선의 위쪽은 아무 곳에도 닿지 않습니다. 이 끝들을 모두 똑같이 다루려고 실수축에 점 하나 $[1 : 0]$을 더한 것이 이상점의 집합입니다. 일차분수변환은 이 집합도 자신으로 옮기므로, 세로 반직선과 반원을 서로 바꾸어 놓을 수 있습니다.

:::figure{name="hyperbolic-line" alt="상반평면의 두 점 z = 1 + 2i와 w = 4 + i를 지나는 굵은 주황 반원. 중심은 실수축의 2이고 반지름은 약 2.24이다. z만 지나는 다른 쌍곡 직선들이 가는 회색 선으로 그려져 있다."}
$z = 1 + 2i$를 지나는 쌍곡 직선은 여럿이지만(회색), $w$까지 지나는 것은 주황 하나뿐입니다. $w$를 옮기면 (3)의 계수와 함께 바뀌고, $w$의 실수부가 $1$이면 세로 쌍곡 직선이 됩니다. 적은 값은 소수 둘째 자리까지 반올림했습니다.
:::

## 성질의 증명

:::proof
$z \in \mathfrak{H}$에 대하여 $\mathbb{R}^3$의 원소 $V(z) = (|z|^2, \operatorname{Re} z, 1)$을 두면, $z$가 계수가 $n = (a, b, c)$인 쌍곡 직선의 원소인 것은 정확히 $\langle n, V(z) \rangle = 0$일 때이다. 이름 $V$는 이 증명 안에서만 쓴다. 실수의 계산은 [[real-number-arithmetic]], 순서는 [[order-properties-of-reals]]에 의한다.

**1의 증명.** $a = 0$이면 $b^2 > 0$이므로 $b \ne 0$이고 식은 $\operatorname{Re} z = -c/b$이다. $a \ne 0$이면 $m$이 실수일 때 $|z - m|^2 = |z|^2 - 2m\operatorname{Re} z + m^2$이므로, $m = -b/(2a)$에 대하여
$$
\begin{aligned}
&a|z|^2 + b\operatorname{Re} z + c \\
&\quad = a\Bigl(|z - m|^2 - \frac{b^2 - 4ac}{4a^2}\Bigr)
\end{aligned}
$$
이고, 이것이 $0$인 것은 정확히 $|z - m| = R$일 때이다. 거꾸로의 두 집합은 식을 그대로 펼친 것이고, $b^2 - 4ac$는 각각 $1$과 $4m^2 - 4(m^2 - R^2) = 4R^2$이어서 양수이다.

세로 쌍곡 직선은 모든 $t > 0$에서 $x_0 + it$를 원소로 갖는다. 반원인 것은 $-R < u < R$인 모든 실수 $u$에서 $m + u + i\sqrt{R^2 - u^2}$을 원소로 갖는다. 그러므로 무한집합이다. $z$에서의 값이 $a|z|^2 + b\operatorname{Re} z + c$인 함수는 $\mathfrak{H}$에서 연속이므로 그것이 $0$인 점 전체는 $\mathfrak{H}$에서 닫힌집합이다. 앞의 점들의 허수부는 양수이면서 얼마든지 작으므로, 상반평면의 (6)에 의해 쌍곡 직선은 콤팩트가 아니다.

**3의 증명.** $z \ne w$라 하고 $x = \operatorname{Re} z$, $x' = \operatorname{Re} w$, $p = |z|^2$, $q = |w|^2$으로 두자. $x = x'$이고 $p = q$이면 $(\operatorname{Im} z)^2 = (\operatorname{Im} w)^2$이고 두 허수부는 양수이므로 $z = w$가 되어 버린다. 따라서 $x - x'$과 $p - q$ 가운데 적어도 하나는 $0$이 아니다. $n = V(z) \times V(w)$로 두면 외적의 (3)에 의해 $\langle n, V(z) \rangle = \langle n, V(w) \rangle = 0$이고, 성분은 진술의 $a = x - x'$, $b = q - p$, $c = px' - qx$이다. 이때
$$
\begin{aligned}
&b^2 - 4ac \\
&\quad = (q - p)^2 - 4(x - x')(px' - qx) \\
&\quad = (p - q)^2 - 4xx'(p + q) \\
&\qquad + 4px'^2 + 4qx^2
\end{aligned}
$$
이다. 한편 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해 $2\operatorname{Im} z\operatorname{Im} w\cosh d_{\mathfrak{H}}(z, w) = p + q - 2xx'$이고 $(\operatorname{Im} z)^2 = p - x^2$, $(\operatorname{Im} w)^2 = q - x'^2$이므로
$$
\begin{aligned}
&4(\operatorname{Im} z\operatorname{Im} w)^2\bigl(\sinh d_{\mathfrak{H}}(z, w)\bigr)^2 \\
&\quad = (p + q - 2xx')^2 \\
&\qquad - 4(p - x^2)(q - x'^2) \\
&\quad = (p - q)^2 - 4xx'(p + q) \\
&\qquad + 4px'^2 + 4qx^2
\end{aligned}
$$
이다. 두 식은 같다. $z \ne w$이면 $0 < d_{\mathfrak{H}}(z, w)$이므로 이 값은 양수이다. 따라서 $n$은 쌍곡 직선의 계수이고 그 직선은 $z$, $w$를 원소로 갖는다.

$n' = (a', b', c')$도 $z$, $w$를 원소로 갖는 쌍곡 직선의 계수라 하자. 두 식 $a'p + b'x + c' = 0$, $a'q + b'x' + c' = 0$을 빼면 $a'(p - q) + b'(x - x') = 0$이다. $(x - x')^2 + (p - q)^2 > 0$이므로
$$
k = \frac{a'(x - x') - b'(p - q)}{(x - x')^2 + (p - q)^2}
$$
로 두면 $a' = k(x - x') = ka$이고 $b' = -k(p - q) = kb$이다. 첫째 식에서 $c' = -a'p - b'x = k(-ap - bx) = kc$이다. 곧 $n' = kn$이고, $b'^2 - 4a'c' > 0$이므로 $k \ne 0$이다. 계수가 $kn$인 쌍곡 직선은 계수가 $n$인 것과 같은 집합이므로 직선은 하나뿐이다.

**2의 증명.** $k \ne 0$이면 $kn$과 $n$의 식은 같은 점에서 $0$이다. 거꾸로 두 쌍곡 직선이 같은 집합 $L$이라 하자. (1)에 의해 $L$에는 서로 다른 두 점 $z$, $w$가 있고, (3)의 증명의 마지막 문단에 의해 두 계수는 모두 $V(z) \times V(w)$의 $0$이 아닌 실수배이다. 따라서 하나는 다른 하나의 $0$이 아닌 실수배이다.

**4의 증명.** 두 쌍곡 직선에 서로 다른 두 점이 함께 들면 (3)에 의해 두 직선은 같다.

**5의 증명.** $[s : t]$의 대표를 $k(s, t)$($k$는 $0$이 아닌 실수)로 바꾸면 $as^2 + bst + ct^2$은 $k^2$배가 된다. $[s : t]$에 실수인 대표는 서로 $0$이 아닌 실수배이므로 조건은 대표와 무관하다.

(i) $a = 0$이면 식은 $t(bs + ct) = 0$이고 $b \ne 0$이므로 해는 $[1 : 0]$과 $[-c/b : 1]$이다. $a \ne 0$이면 $t = 0$에서 $s = 0$이 되어 버리므로 $[1 : 0]$은 해가 아니고, $[u : 1]$이 해인 것은 정확히 $au^2 + bu + c = 0$, 곧 $u = m \pm R$일 때이다. $R > 0$이므로 둘은 서로 다르다.

(ii) $P = \jmath(u)$, $Q = \jmath(u')$($u \ne u'$)이면 (i)에 의해 구하는 직선은 반원이고 $m = (u + u')/2$, $R = |u - u'|/2$이어야 하며, 이 반원은 조건에 맞는다. 하나가 $[1 : 0]$이고 다른 하나가 $\jmath(u)$이면 (i)에 의해 $\{z \in \mathfrak{H} : \operatorname{Re} z = u\}$뿐이다.

(iii) $P = [1 : 0]$이면 (i)에 의해 $z$를 지나는 세로 쌍곡 직선뿐이다. $P = \jmath(u)$라 하자. $\operatorname{Re} z = u$이면 세로 쌍곡 직선 하나가 조건에 맞고, 반원은 맞지 않는다. 반원이 $u$를 끝으로 갖고 $u$와 실수부가 같은 $z$를 지나면 $|z - m| = R = |u - m|$이어서 $\operatorname{Im} z = 0$이 되기 때문이다. $\operatorname{Re} z \ne u$이면 세로 쌍곡 직선은 맞지 않는다. 중심이 실수 $m$인 반원이 맞는 것은 정확히 $|z - m| = |u - m| > 0$일 때이다. 앞의 등식은
$$
2(\operatorname{Re} z - u)\,m = |z|^2 - u^2
$$
이고 해 $m$은 정확히 하나이다. 이때 $|z - m| \ge \operatorname{Im} z > 0$이다.

**6의 증명.** (i) $A = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$, $D = \det A$, $B = \begin{pmatrix} \delta & -\beta \\ -\gamma & \alpha \end{pmatrix}$로 두면 $\det B = D$이고 $h_B = h_A^{-1}$이다([[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1), (3)). 실수 $s$, $t$에 대하여 $q(s, t) = as^2 + bst + ct^2$으로 쓰고
$$
\begin{aligned}
&q(\delta s - \beta t, -\gamma s + \alpha t) \\
&\quad = a's^2 + b'st + c't^2
\end{aligned}
$$
으로 $a'$, $b'$, $c'$을 정하자. 펼치면
$$
\begin{aligned}
a' &= a\delta^2 - b\gamma\delta + c\gamma^2, \\
b' &= -2a\beta\delta + b(\alpha\delta + \beta\gamma) \\
&\quad - 2c\alpha\gamma, \\
c' &= a\beta^2 - b\alpha\beta + c\alpha^2
\end{aligned}
$$
이고, 다시 펼쳐 정리하면 $b'^2 - 4a'c' = D^2(b^2 - 4ac) > 0$이다. $w \in \mathfrak{H}$이고 $z = h_B(w)$이면 $z = \zeta/\eta$($\zeta = \delta w - \beta$, $\eta = -\gamma w + \alpha \ne 0$)이므로
$$
\begin{aligned}
&|\eta|^2\bigl(a|z|^2 + b\operatorname{Re} z + c\bigr) \\
&\quad = a|\zeta|^2 + b\operatorname{Re}(\zeta\overline{\eta}) + c|\eta|^2 \\
&\quad = a'|w|^2 + b'\operatorname{Re} w + c'
\end{aligned}
$$
이다. $w \in h_A(L)$인 것은 정확히 $h_B(w) \in L$일 때이므로 $h_A(L)$은 계수가 $(a', b', c')$인 쌍곡 직선이다. $P = [s : t]$($s$, $t$는 실수)이면 $AP = [\alpha s + \beta t : \gamma s + \delta t]$도 이상점이다. $q(s, t) = 0$이면
$$
\begin{aligned}
&a's'^2 + b's't' + c't'^2 \\
&\quad = q(Ds, Dt) = D^2q(s, t) = 0
\end{aligned}
$$
($s' = \alpha s + \beta t$, $t' = \gamma s + \delta t$)이므로 $AP$는 $h_A(L)$의 이상점이다. $A$가 정하는 변환은 단사이므로(뫼비우스 변환의 (2)) $AP \ne AQ$이고, (5)의 (i)에 의해 이 둘이 전부이다.

(ii) $|-\overline{z}| = |z|$이고 $\operatorname{Re}(-\overline{z}) = -\operatorname{Re} z$이며 $\operatorname{ref}_0$은 자신이 역함수이므로, $\operatorname{ref}_0(L)$은 계수가 $(a, -b, c)$인 쌍곡 직선이다. $q(s, t) = as^2 - b(-s)t + ct^2 = a(-s)^2 + (-b)(-s)t + ct^2$이므로 이상점에 관한 말이 나온다.

(iii) $L$에서 $z$가 아닌 점 $w$를 하나 잡고 $r = d_{\mathfrak{H}}(z, w) > 0$이라 하자. $d_{\mathfrak{H}}(i, i\exp(r)) = r$이므로(상반평면의 쌍곡 거리의 (5)) 쌍곡 등거리사상의 (4)에 의해 $h_C(z) = i$, $h_C(w) = i\exp(r)$인 $C \in SL_2(\mathbb{R})$가 있다. $h_C(L)$은 (i)에 의해 쌍곡 직선이고 허수축의 서로 다른 두 점을 원소로 가지므로 (3)에 의해 허수축이다. 같은 방법으로 $h_{C'}(L')$이 허수축이고 $h_{C'}(z') = i$인 $C'$을 얻고, $B = C'^{-1}C$로 두면 된다.
:::

## 예시와 반례

:::example[두 점을 지나는 반원]
$z = 1 + 2i$, $w = 4 + i$이면 $|z|^2 = 5$, $|w|^2 = 17$이므로 (3)의 계수는 $a = 1 - 4 = -3$, $b = 17 - 5 = 12$, $c = 5 \cdot 4 - 17 \cdot 1 = 3$입니다. $-3$으로 나누면 $|z|^2 - 4\operatorname{Re} z - 1 = 0$, 곧 $|z - 2| = \sqrt{5}$입니다. 실제로 $|1 + 2i - 2|^2 = 5$이고 $|4 + i - 2|^2 = 5$입니다. 이상점은 $\jmath(2 - \sqrt{5})$와 $\jmath(2 + \sqrt{5})$입니다.
:::

:::example[세로 직선을 반원으로 옮기기]
$L = \{z \in \mathfrak{H} : \operatorname{Re} z = 1\}$의 이상점은 $\jmath(1)$과 $[1 : 0]$입니다. $z$를 $-1/z$로 보내면 이상점은 $\jmath(-1)$과 $\jmath(0)$으로 갑니다. 그래서 $L$의 상은 $-1$과 $0$을 끝으로 갖는 반원 $\{z \in \mathfrak{H} : |z + \tfrac{1}{2}| = \tfrac{1}{2}\}$입니다. $L$의 점 $1 + i$는 $-1/(1 + i) = -\tfrac{1}{2} + \tfrac{1}{2}i$로 가고, 이 점은 반원의 꼭대기입니다.
:::

:::counterexample[b² − 4ac 가 양수가 아니면 식이 정하는 집합이 쌍곡 직선이 아니다]
$a = 1$, $b = 0$, $c = 1$이면 $|z|^2 + 1 = 0$인 점은 없습니다. $a = 1$, $b = c = 0$이면 $|z|^2 = 0$이고 $0$은 $\mathfrak{H}$의 점이 아니므로 역시 공집합입니다. $a = b = c = 0$이면 $\mathfrak{H}$ 전체입니다. 세 경우에 $b^2 - 4ac$는 차례로 $-4$, $0$, $0$입니다.
:::

:::counterexample[한 직선과 만나지 않으며 한 점을 지나는 직선이 여럿인 예]
허수축 밖의 점 $2 + i$를 지나고 허수축과 만나지 않는 쌍곡 직선은 하나가 아닙니다. 세로 쌍곡 직선 $\{z \in \mathfrak{H} : \operatorname{Re} z = 2\}$가 그렇고, 반원 $\{z \in \mathfrak{H} : |z - 2| = 1\}$도 실수부가 $1$보다 큰 점만 가지므로 그렇습니다. 유클리드 평면에서 직선 밖의 한 점을 지나는 평행선이 하나인 것과 다릅니다. (4)는 두 쌍곡 직선이 만난다고 말하지 않습니다.
:::

## 확인 질문

:::check[중심이 실수가 아닌 원의 $\mathfrak{H}$ 안의 부분은 쌍곡 직선인가?]
아닙니다. 예컨대 $|z - 2i| = 1$인 점 전체는 $\mathfrak{H}$에 들지만, $\operatorname{Re} z = 0$인 점이 $i$와 $3i$ 둘입니다. 반원인 쌍곡 직선에는 실수부가 같은 점이 많아야 하나이고, 세로 쌍곡 직선이라면 모든 점의 실수부가 같아야 합니다. 이 원에는 $1 + 2i$도 있으므로 어느 쪽도 아닙니다.
:::

:::check[$\jmath(-1)$과 $\jmath(3)$을 이상점으로 갖는 쌍곡 직선은 무엇인가?]
중심이 $1$이고 반지름이 $2$인 반원 $\{z \in \mathfrak{H} : |z - 1| = 2\}$입니다. 계수는 $(1, -2, -3)$이고 $u^2 - 2u - 3 = (u + 1)(u - 3)$입니다.
:::
