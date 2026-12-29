---
title: 두 줄의 점으로 만든 띠무늬
title_en: Frieze Patterns from Two Rows of Points
aliases: [띠무늬의 예, 일곱 가지 띠무늬의 도형, 띠무늬군의 실현, examples of frieze patterns, seven frieze patterns]
kind: proposition
field: geometry
msc: ["20H15", "51F15", "52C20"]
level: undergrad
summary: "위아래 두 줄에 점을 되풀이해 찍은 도형의 대칭변환군을 좌표로 계산한다. 두 줄이 모두 비지 않고 마디마다 점이 유한 개이면 그 대칭은 띠무늬군이고, 점을 찍는 자리를 바꾸는 것만으로 일곱 종류가 모두 나온다. 따라서 모든 띠무늬군은 어떤 도형의 대칭변환군 전체와 같다."
requires: [rigid-motion-of-rn, discrete-subgroup-has-basis, floor-function, euclidean-group, symmetry-group-of-a-figure, translation-lattice-and-point-group, plane-discrete-groups-by-rank, frieze-group, classification-of-frieze-groups]
proof: full
sources:
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, Table 1, p.4"
    checked: original
    note: "출처는 일곱 군의 이름과 표시를 표로 적는다. 두 줄의 점으로 된 도형과 (1)–(3)의 진술과 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $(A, b)$와 $\operatorname{E}(2)$는 [[euclidean-group|유클리드 군]], $L_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 띠무늬군과 $M$은 [[frieze-group|띠무늬군]], 띠무늬군의 종류는 [[classification-of-frieze-groups|띠무늬군의 분류]]의 것이다. $e_1 = (1, 0)$이다. $S \subseteq \mathbb{R}$이고 $\varepsilon$, $u$가 실수이면 $\varepsilon S + u = \{\varepsilon r + u : r \in S\}$이다.

**두 줄의 점.** $U$, $D \subseteq \mathbb{R}$에 대하여
$$
\begin{aligned}
\operatorname{Dots}(U, D) = &\{(r, 1) : r \in U\} \\
&\cup \{(r, -1) : r \in D\}
\end{aligned}
$$
로 둔다. $U$는 윗줄, $D$는 아랫줄의 점의 자리이다. $F \subseteq \mathbb{R}$에 대하여 $F + \mathbb{Z} = \{r + k : r \in F,\ k \in \mathbb{Z}\}$로 쓴다.

다음이 성립한다.

1. (**두 줄의 점의 대칭**) $U$와 $D$가 공집합이 아니고 $U + 1 = U$, $D + 1 = D$이며, $0 \le r < 1$인 $r \in U$와 $0 \le r < 1$인 $r \in D$가 각각 유한 개라 하자. $G = \operatorname{Fig}(\operatorname{Dots}(U, D))$는 띠무늬군이고 $L_G = \mathbb{Z}(te_1)$인 실수 $t > 0$이 있다. $G$의 원소는 정확히 다음 두 가지이다.
   - (i) $\varepsilon \in \{1, -1\}$이고 $u$가 $\varepsilon U + u = U$, $\varepsilon D + u = D$인 실수일 때, $\begin{pmatrix} \varepsilon & 0 \\ 0 & 1 \end{pmatrix}$과 $ue_1$의 짝.
   - (ii) $\varepsilon \in \{1, -1\}$이고 $u$가 $\varepsilon U + u = D$, $\varepsilon D + u = U$인 실수일 때, $\begin{pmatrix} \varepsilon & 0 \\ 0 & -1 \end{pmatrix}$과 $ue_1$의 짝.
2. (**일곱 도형**) $C = \{0, \frac{1}{6}, \frac{1}{2}\} + \mathbb{Z}$라 하고 $-C = \{-r : r \in C\}$, $\frac{1}{2}\mathbb{Z} = \{\frac{k}{2} : k \in \mathbb{Z}\}$, $\frac{1}{2} + \mathbb{Z} = \{\frac{1}{2} + k : k \in \mathbb{Z}\}$라 하자. 아래 표의 $U$, $D$에 대하여 $\operatorname{Fig}(\operatorname{Dots}(U, D))$의 평행이동 벡터의 군은 $\mathbb{Z}e_1$이고 종류는 표와 같다.

   | 종류 | $U$ | $D$ |
   |---|---|---|
   | $\mathrm{p1}$ | $C$ | $\mathbb{Z}$ |
   | $\mathrm{p11g}$ | $C$ | $C + \frac{1}{2}$ |
   | $\mathrm{p11m}$ | $C$ | $C$ |
   | $\mathrm{p1m1}$ | $\mathbb{Z}$ | $\frac{1}{2}\mathbb{Z}$ |
   | $\mathrm{p2}$ | $C$ | $-C$ |
   | $\mathrm{p2mg}$ | $\mathbb{Z}$ | $\frac{1}{2} + \mathbb{Z}$ |
   | $\mathrm{p2mm}$ | $\mathbb{Z}$ | $\mathbb{Z}$ |

3. (**모든 띠무늬군은 도형의 대칭이다**) $G$가 띠무늬군이면 $G = \operatorname{Fig}(X)$인 $X \subseteq \mathbb{R}^2$이 있다.
:::

:::english
$\operatorname{Fig}$ is as in "Symmetry Group of a Figure", $(A, b)$ and $\operatorname{E}(2)$ as in "Euclidean Group", $L_G$ as in "Translation Lattice and Point Group", frieze groups and $M$ as in "Frieze Groups", and the type of a frieze group as in "Classification of Frieze Groups". Let $e_1 = (1, 0)$. For $S \subseteq \mathbb{R}$ and real $\varepsilon$, $u$ put $\varepsilon S + u = \{\varepsilon r + u : r \in S\}$.

**Two rows of points.** For $U$, $D \subseteq \mathbb{R}$ put
$$
\begin{aligned}
\operatorname{Dots}(U, D) = &\{(r, 1) : r \in U\} \\
&\cup \{(r, -1) : r \in D\}.
\end{aligned}
$$
$U$ gives the positions in the upper row and $D$ those in the lower row. For $F \subseteq \mathbb{R}$ write $F + \mathbb{Z} = \{r + k : r \in F,\ k \in \mathbb{Z}\}$.

The following hold.

1. (**Symmetries of two rows of points**) Let $U$ and $D$ be nonempty with $U + 1 = U$, $D + 1 = D$, and suppose that there are only finitely many $r \in U$ with $0 \le r < 1$ and only finitely many $r \in D$ with $0 \le r < 1$. Then $G = \operatorname{Fig}(\operatorname{Dots}(U, D))$ is a frieze group and $L_G = \mathbb{Z}(te_1)$ for some real $t > 0$. The elements of $G$ are exactly the following two kinds.
   - (i) For $\varepsilon \in \{1, -1\}$ and real $u$ with $\varepsilon U + u = U$, $\varepsilon D + u = D$, the pair of $\begin{pmatrix} \varepsilon & 0 \\ 0 & 1 \end{pmatrix}$ and $ue_1$.
   - (ii) For $\varepsilon \in \{1, -1\}$ and real $u$ with $\varepsilon U + u = D$, $\varepsilon D + u = U$, the pair of $\begin{pmatrix} \varepsilon & 0 \\ 0 & -1 \end{pmatrix}$ and $ue_1$.
2. (**Seven figures**) Let $C = \{0, \frac{1}{6}, \frac{1}{2}\} + \mathbb{Z}$, $-C = \{-r : r \in C\}$, $\frac{1}{2}\mathbb{Z} = \{\frac{k}{2} : k \in \mathbb{Z}\}$ and $\frac{1}{2} + \mathbb{Z} = \{\frac{1}{2} + k : k \in \mathbb{Z}\}$. For the $U$, $D$ in the table below, the group of translation vectors of $\operatorname{Fig}(\operatorname{Dots}(U, D))$ is $\mathbb{Z}e_1$ and the type is as listed.

   | Type | $U$ | $D$ |
   |---|---|---|
   | $\mathrm{p1}$ | $C$ | $\mathbb{Z}$ |
   | $\mathrm{p11g}$ | $C$ | $C + \frac{1}{2}$ |
   | $\mathrm{p11m}$ | $C$ | $C$ |
   | $\mathrm{p1m1}$ | $\mathbb{Z}$ | $\frac{1}{2}\mathbb{Z}$ |
   | $\mathrm{p2}$ | $C$ | $-C$ |
   | $\mathrm{p2mg}$ | $\mathbb{Z}$ | $\frac{1}{2} + \mathbb{Z}$ |
   | $\mathrm{p2mm}$ | $\mathbb{Z}$ | $\mathbb{Z}$ |

3. (**Every frieze group is the symmetry of a figure**) If $G$ is a frieze group, there is $X \subseteq \mathbb{R}^2$ with $G = \operatorname{Fig}(X)$.
:::

## 직관

분류 정리는 있을 수 있는 목록이 일곱을 넘지 않는다고 말합니다. 그 일곱이 정말 무늬의 대칭으로 나타나는지는 따로 확인할 일입니다. 여기서는 점만 찍어서 확인합니다. 오선지에서 줄 두 개만 남기고 마디마다 같은 자리에 음표를 찍는다고 생각하면 됩니다. 마디 하나가 평행이동의 간격입니다.

점 세 개를 $0$, $\frac{1}{6}$, $\frac{1}{2}$에 찍으면 이웃한 간격이 $\frac{1}{6}$, $\frac{1}{3}$, $\frac{1}{2}$로 되풀이됩니다. 왼쪽부터 읽으면 간격이 점점 넓어지다가 처음으로 돌아가고, 오른쪽부터 읽으면 점점 좁아집니다. 그래서 이 줄은 좌우로 뒤집으면 달라집니다. 반대로 마디마다 점 하나뿐인 줄은 뒤집어도 같습니다. 윗줄을 이 둘 가운데 하나로 놓고 아랫줄을 윗줄의 복사본, 반 칸 민 것, 뒤집은 것, 아예 다른 것으로 바꾸면 일곱 가지가 차례로 나옵니다.

두 줄의 점의 개수를 다르게 하면 위와 아래를 바꾸는 대칭이 한꺼번에 사라진다는 것도 쓸모가 있습니다. $\mathrm{p1}$과 $\mathrm{p1m1}$의 아랫줄이 그 구실을 합니다.

## 증명

:::idea
대칭변환은 두 높이 $1$과 $-1$을 그대로 두거나 맞바꾼다. 그래서 문제는 직선 위의 두 집합 $U$, $D$를 옮기고 뒤집는 문제로 바뀐다. 점이 마디마다 유한 개이므로 평행이동의 간격은 $0$에 가까워질 수 없다.
:::

:::hint[(1)]
$b \in L_G$의 둘째 성분이 $0$이 아니면 점 하나를 두 번 밀 때 어디로 가는가?
:::

:::hint[(2)]
$C$에 $6$을 곱하면 $6$으로 나눈 나머지가 $0$, $1$, $3$인 정수 전체가 된다.
:::

:::proof
**1의 증명.** $X = \operatorname{Dots}(U, D)$, $G = \operatorname{Fig}(X)$라 하자.

평행이동을 먼저 본다. $b = (b_1, b_2) \in L_G$라 하고 $r \in U$를 하나 잡자. $(r, 1) \in X$이므로 $(r + b_1, 1 + b_2)$와 $(r + 2b_1, 1 + 2b_2)$가 $X$의 점이고, $b_2$와 $2b_2$는 모두 $0$이거나 $-2$이다. 따라서 $b_2 = 0$이다. 곧 $L_G \subseteq \{te_1 : t \in \mathbb{R}\}$이다. $U + 1 = U$, $D + 1 = D$이므로 $e_1 \in L_G$이다. $te_1 \in L_G$이면 $r + t \in U$이다. $m$이 자연수일 때 $r - m \le x \le r + m$인 $x \in U$는 유한 개이다. 이런 $x$에서 [[floor-function|바닥]] $\lfloor x \rfloor$를 뺀 $x - \lfloor x \rfloor$는 $0 \le x' < 1$인 $U$의 원소 $x'$이고 정수 $\lfloor x \rfloor$는 유한 개의 값만 갖기 때문이다. 그러므로 $|t| \le m$이고 $te_1 \in L_G$인 $t$는 유한 개이고, $L_G$는 $\mathbb{R}^2$의 이산 부분군이다. $L_G$에는 일차독립인 $\mathbb{Z}$-기저가 있다([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (3)). $L_G$의 원소는 모두 $e_1$의 실수배이고 $L_G \ne \{0\}$이므로 그 길이는 $1$이다. 곧 $L_G = \mathbb{Z}(te_1)$인 $t \ne 0$이 있고, 부호를 바꾸어 $t > 0$이라 할 수 있다. [[frieze-group|띠무늬군]]의 (1)에 의해 $G$는 띠무늬군이다.

[[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (3)을 $a = te_1$, $\alpha = 0$으로 쓰면 $G$의 원소의 직교행렬 부분은 $I$, $-I$, $M$, $-M$ 가운데 하나이다. $g = (A, b) \in \operatorname{E}(2)$이고 $A$의 대각성분이 $\varepsilon$, $\delta$, $b = (u, b_2)$라 하자. $g(r, y) = (\varepsilon r + u, \delta y + b_2)$이다. $g(X) = X$이면 $U$와 $D$가 공집합이 아니므로 $\{\delta + b_2, -\delta + b_2\} = \{1, -1\}$이고, 두 수를 더하면 $2b_2 = 0$이다. $b_2 = 0$이고 $\delta = 1$이면 $g(X) = \operatorname{Dots}(\varepsilon U + u, \varepsilon D + u)$이고, $\delta = -1$이면 $g(X) = \operatorname{Dots}(\varepsilon D + u, \varepsilon U + u)$이다. $\operatorname{Dots}(U, D)$는 $U$와 $D$를 정하므로 $g(X) = X$인 것은 정확히 (i) 또는 (ii)의 조건이 성립할 때이다.

**2의 증명.** 표의 집합은 모두 (1)의 조건을 만족한다. 먼저 다음 둘을 보인다. $\varepsilon \in \{1, -1\}$이고 $u$는 실수이다.
- (ㄱ) $\varepsilon C + u = C$인 것은 정확히 $\varepsilon = 1$이고 $u \in \mathbb{Z}$일 때이다.
- (ㄴ) $v$가 실수일 때 $\varepsilon\mathbb{Z} + u = \{v + k : k \in \mathbb{Z}\}$인 것은 정확히 $u - v \in \mathbb{Z}$일 때이다.

(ㄴ)은 $\varepsilon\mathbb{Z} = \mathbb{Z}$이므로 분명하다. (ㄱ)을 보자. $\varepsilon = 1$이고 $u \in \mathbb{Z}$이면 $C + u = C$이다. 거꾸로 $\varepsilon C + u = C$라 하자. $0 \in C$이므로 $u \in C$이고, 정수를 더하는 것은 $C$를 바꾸지 않으므로 $u$는 $0$, $\frac{1}{6}$, $\frac{1}{2}$ 가운데 하나라 해도 된다. $6C$는 $6$으로 나눈 나머지가 $0$, $1$, $3$인 정수 전체이다. $6(\varepsilon C + u)$의 원소를 $6$으로 나눈 나머지는 다음과 같다.

| | $u = 0$ | $u = \frac{1}{6}$ | $u = \frac{1}{2}$ |
|---|---|---|---|
| $\varepsilon = 1$ | $0, 1, 3$ | $1, 2, 4$ | $3, 4, 0$ |
| $\varepsilon = -1$ | $0, 5, 3$ | $1, 0, 4$ | $3, 2, 0$ |

나머지의 집합이 $\{0, 1, 3\}$인 것은 $\varepsilon = 1$, $u = 0$뿐이다.

또 $S + 1 = S$인 $S$에서 $0 \le r < 1$인 $r \in S$의 개수를 $S$의 '마디의 점의 개수'라 하면, $\varepsilon S + u$의 마디의 점의 개수는 $S$의 것과 같다. 두 원소의 차가 정수인지는 $r$를 $\varepsilon r + u$로 옮겨도 바뀌지 않고, 마디의 점의 개수는 차가 정수인 것끼리 묶은 묶음의 개수이기 때문이다. 따라서 $U$와 $D$의 마디의 점의 개수가 다르면 (ii)의 원소는 없다.

이제 줄마다 (1)의 (i), (ii)의 원소를 찾는다. 평행이동은 (i)에서 $\varepsilon = 1$인 것이다. $U$는 $C$이거나 $\mathbb{Z}$이므로 (ㄱ), (ㄴ)에 의해 $U + u = U$이면 $u \in \mathbb{Z}$이고, 일곱 줄 모두 $L_G = \mathbb{Z}e_1$이다. $R = M$이다.

$U = C$인 네 줄에서는 (ㄱ)에 의해 (i)의 원소가 평행이동뿐이다. 곧 (나)의 답은 "아니오"이다.
- $\mathrm{p1}$: 마디의 점의 개수가 $3$과 $1$이므로 (ii)의 원소가 없다. 네 물음의 답이 모두 "아니오"이다.
- $\mathrm{p11g}$: $D = C + \frac{1}{2}$이다. $\varepsilon C + u = C + \frac{1}{2}$인 것은 (ㄱ)에 의해 정확히 $\varepsilon = 1$이고 $u - \frac{1}{2} \in \mathbb{Z}$일 때이고, 그때 $D + u = C + \frac{1}{2} + u = C$이다. (ii)의 원소는 $(M, (k + \frac{1}{2})e_1)$이다. $G$는 분류의 표의 $\mathrm{p11g}$ 자신이다.
- $\mathrm{p11m}$: $D = C$이므로 (ii)의 원소는 (ㄱ)에 의해 $(M, ke_1)$이다. $G$는 표의 $\mathrm{p11m}$ 자신이다.
- $\mathrm{p2}$: $D = -C$이다. $\varepsilon C + u = -C$는 $-\varepsilon C - u = C$와 같고, (ㄱ)에 의해 정확히 $\varepsilon = -1$이고 $u \in \mathbb{Z}$일 때이다. 그때 $\varepsilon D + u = C + u = C$이다. (ii)의 원소는 $(-I, ke_1)$이고 $G$는 표의 $\mathrm{p2}$ 자신이다.

$U = \mathbb{Z}$인 세 줄을 보자.
- $\mathrm{p1m1}$: $\varepsilon U + u = U$이면 $u \in \mathbb{Z}$이고, 그때 $D = \frac{1}{2}\mathbb{Z}$에서 $\varepsilon D + u = D$이다. (i)의 원소는 $(I, ke_1)$과 $(-M, ke_1)$이다. 마디의 점의 개수가 $1$과 $2$이므로 (ii)의 원소는 없다. $G$는 표의 $\mathrm{p1m1}$ 자신이다.
- $\mathrm{p2mg}$: $u \in \mathbb{Z}$이면 $\varepsilon D + u = D$이므로($-\frac{1}{2}$과 $\frac{1}{2}$의 차는 정수이다) (i)의 원소는 $(I, ke_1)$과 $(-M, ke_1)$이다. $\varepsilon U + u = D$인 것은 (ㄴ)에 의해 정확히 $u - \frac{1}{2} \in \mathbb{Z}$일 때이고, 그때 $\varepsilon D + u = \mathbb{Z} = U$이다. (ii)의 원소는 $(M, (k + \frac{1}{2})e_1)$과 $(-I, (k + \frac{1}{2})e_1)$이다. $M$이 고정하는 벡터 $(k + \frac{1}{2})e_1$은 $0$이 아니므로 직교행렬 부분이 $M$인 원소는 반사가 아니다([[classification-of-frieze-groups|띠무늬군의 분류]]의 (3)의 물음 (라)). 네 물음의 답은 예, 예, 예, 아니오이고 종류는 $\mathrm{p2mg}$이다.
- $\mathrm{p2mm}$: $D = U$이므로 (i), (ii)의 원소는 (ㄴ)에 의해 네 행렬 $A$와 모든 정수 $k$에 대한 $(A, ke_1)$이다. $G$는 표의 $\mathrm{p2mm}$ 자신이다.

**3의 증명.** $G$의 종류가 가리키는 (2)의 도형을 $X_0$이라 하자. $\operatorname{Fig}(X_0)$과 $G$는 종류가 같으므로 닮음 켤레이고([[classification-of-frieze-groups|띠무늬군의 분류]]의 (4)), $G = \psi \operatorname{Fig}(X_0) \psi^{-1}$인 $\psi(x) = cQx + s$가 있다. $\psi$와 $\psi^{-1}$은 거리를 각각 $c$배, $1/c$배 하므로 $f$가 거리를 바꾸지 않는 것은 정확히 $\psi f \psi^{-1}$이 그럴 때이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (2)에 의해 $f \in \operatorname{E}(2)$인 것은 정확히 $\psi f \psi^{-1} \in \operatorname{E}(2)$일 때이고, $f(X_0) = X_0$인 것은 정확히 $\psi f \psi^{-1}$이 $\psi(X_0)$을 보존할 때이다. 따라서 $\operatorname{Fig}(\psi(X_0)) = \psi \operatorname{Fig}(X_0) \psi^{-1} = G$이다.
:::

## 예시와 반례

:::example[글자를 늘어놓은 띠]
같은 글자를 같은 간격으로 끝없이 늘어놓아도 일곱 가지를 만들 수 있습니다. 글자는 아래의 "까닭"에 적은 대칭만 갖는 이상적인 모양이라고 하고, 띠의 대칭도 글자를 글자로 옮기는 것뿐이라고 합시다.

| 띠 | 종류 | 까닭 |
|---|---|---|
| F F F F | $\mathrm{p1}$ | F 에는 대칭이 없다 |
| Γ L Γ L | $\mathrm{p11g}$ | Γ 를 위아래로 뒤집으면 L 이다 |
| D D D D | $\mathrm{p11m}$ | D 는 위아래로 뒤집어도 같다 |
| A A A A | $\mathrm{p1m1}$ | A 는 좌우로 뒤집어도 같다 |
| S S S S | $\mathrm{p2}$ | S 는 180도 돌려도 같다 |
| Λ V Λ V | $\mathrm{p2mg}$ | Λ 는 좌우로 뒤집어도 같고 위아래로 뒤집으면 V 이다 |
| H H H H | $\mathrm{p2mm}$ | H 는 어느 쪽으로 뒤집어도 같다 |

Γ L 띠와 Λ V 띠에서는 두 글자가 한 마디이고, 위아래로 뒤집으려면 한 글자만큼, 곧 반 마디를 함께 밀어야 합니다. 그래서 두 띠에는 띠와 나란한 거울이 없습니다.
:::

:::example[지그재그]
$\mathrm{p2mg}$의 도형 $\operatorname{Dots}(\mathbb{Z}, \frac{1}{2} + \mathbb{Z})$의 점을 왼쪽부터 차례로 선분으로 이으면 지그재그 꺾은선이 됩니다. 꼭짓점마다 수직인 거울이 지나고, 이웃한 두 꼭짓점을 잇는 선분의 중점, 예를 들어 $(\frac{1}{4}, 0)$이 180도 회전의 중심입니다. 실제로 $(-I, \frac{1}{2}e_1)$은 $(\frac{1}{4}, 0)$을 고정합니다. 거울과 회전의 중심이 $\frac{1}{4}$만큼 어긋나 있는 것이 $\mathrm{p2mm}$과 다른 점입니다.
:::

:::counterexample[마디에 점이 무한히 많을 때]
(1)에서 마디의 점이 유한 개라는 조건을 빼면 거짓이 됩니다. $U = D = \mathbb{Q}$이면 $U + 1 = U$, $D + 1 = D$이지만 모든 유리수 $t$에서 $te_1 \in L_G$입니다. $L_G$는 한 벡터의 정수배 전체가 아니므로 $\operatorname{Fig}(\operatorname{Dots}(\mathbb{Q}, \mathbb{Q}))$는 띠무늬군이 아닙니다.
:::

:::counterexample[아랫줄이 비었을 때]
$D = \emptyset$이면 (1)의 (i), (ii)가 원소를 모두 적지 못합니다. $\operatorname{Dots}(\mathbb{Z}, \emptyset)$은 직선 $x_2 = 1$ 위에 점을 한 줄로 찍은 것이고, 그 직선에 대한 반사 $(M, (0, 2))$는 모든 점을 고정하는 대칭변환입니다. 벡터 $(0, 2)$는 $e_1$의 실수배가 아닙니다.
:::

## 확인 질문

:::check[$U = D = \{0, \frac{1}{3}\} + \mathbb{Z}$인 도형의 종류는 무엇인가?]
$\mathrm{p2mm}$입니다. 간격이 $\frac{1}{3}$, $\frac{2}{3}$로 번갈아 나오므로 $U + u = U$이면 $u \in \mathbb{Z}$이고, $-U + \frac{1}{3} = U$입니다. $D = U$이므로 (i)과 (ii)에 $\varepsilon = 1$인 원소와 $\varepsilon = -1$인 원소가 모두 있고, $(M, 0)$은 반사입니다. 점이 마디에 둘이면 뒤집어도 같은 줄이 됩니다. 뒤집으면 달라지는 줄을 만들려고 점 셋을 쓴 것입니다.
:::

:::check[$U = \{0, \frac{1}{2}\} + \mathbb{Z}$, $D = \{\frac{1}{4}, \frac{3}{4}\} + \mathbb{Z}$인 도형에서 $L_G$는 무엇이고 종류는 무엇인가?]
$U$는 $\frac{1}{2}$의 정수배 전체이고 $D = U + \frac{1}{4}$이므로 $L_G = \mathbb{Z}(\frac{1}{2}e_1)$입니다. 적힌 마디의 길이가 $1$이어도 실제 간격은 그 절반입니다. $-U = U$이고 $-D = D$이므로 $(-M, 0)$이 있고, $-U + \frac{1}{4} = D$, $-D + \frac{1}{4} = U$이므로 180도 회전 $(-I, \frac{1}{4}e_1)$이 있습니다. $U + u = D$인 $u$는 $\frac{1}{4}$에 $\frac{1}{2}$의 정수배를 더한 것뿐이어서 $0$이 될 수 없으므로 띠와 나란한 거울은 없습니다. 종류는 $\mathrm{p2mg}$입니다.
:::
