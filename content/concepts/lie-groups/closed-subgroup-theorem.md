---
title: 닫힌 부분군 정리
title_en: Closed Subgroup Theorem
aliases: [카르탕의 닫힌 부분군 정리, 폰 노이만의 정리, 지수좌표, Cartan's closed subgroup theorem, exponential coordinates, von Neumann's theorem]
kind: theorem
field: lie-groups
msc: ["22E15"]
level: undergrad
summary: 닫힌 행렬군 G 에서 단위행렬에 충분히 가까운 원소는 모두 리 대수의 작은 원소 하나의 지수이다. 행렬 지수는 리 대수에서 O 의 열린 근방을 G 에서 단위행렬의 열린 근방으로 옮기는 위상동형사상이다.
proof: full
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, matrix-space-metric, matrix-exponential, local-matrix-logarithm, homeomorphism, dimension, lie-algebras-of-classical-groups, orthogonal-projection, orthogonal-complement, exponential-estimates, small-directions-lemma, near-identity-map-lemma, matrix-group-examples]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 7절 The Exponential Mapping, Theorem 3.23과 증명 (p.44–45), Definition 3.25 (p.45); Chapter 2 Matrix Lie Groups, 8절 Exercises, Exercise 1 (p.22); Chapter 4 의 4절, H₀ 의 예 (p.64)"
    checked: original
    note: "출처는 g 의 영의 근방 U 와 G 의 단위행렬의 근방 V 가 있어 지수 사상이 U 를 V 로 위상동형으로 옮긴다고 진술한다. (2)가 이것이고, 이 항목은 반지름을 하나의 수 r 로 적는다. 출처는 e^Xe^Y 의 국소 역을 역함수 정리로 얻고 수열과 부분수열로 귀류하며, 이 항목은 어림의 상수를 밝혀 축소 사상에서 나온 보조정리를 쓴다. 역함수의 연속을 출처는 콤팩트성으로, 이 항목은 국소 로그의 연속으로 얻는다. Chapter 2 의 Exercise 1 과 Chapter 4 의 4절은 무리수의 비로 감기는 부분군을 다루고, 반례 '무리수 기울기로 감긴 부분군' 과 겹친다."
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Proposition 1.10과 증명 (p.8–9), 좌표 φ(x) = g exp(x) 의 정의 (p.9)"
    checked: original
    note: "출처는 지수 사상이 L(G) 의 영의 근방과 G 의 단위행렬의 근방 사이의 전단사를 정한다고 진술한다. 다른 원소 g 의 근방에는 x 에서의 값이 g exp(x) 인 좌표를 준다. (3)이 이것이다. 출처는 좌표가 바뀔 때의 함수가 해석적이라고도 적고, 이 항목은 위상동형까지만 말한다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.4절 Closed subgroups, Theorem 1.45와 증명, Claims 1.48–1.50 (p.20–21)"
    checked: original
    note: "출처는 리 군의 닫힌 부분군이 묻힌 리 부분군이라고 진술한다. 그 증명의 마지막 단계 Claim 1.50 은 영의 근방 W 에서 H ∩ exp(W) = exp(h ∩ W) 라는 것이고, (1)과 (2)가 행렬군에서 이 말에 해당한다."
  - ref: etingof-lie-groups
    loc: "3.3절 Closed Lie subgroups, Theorem 3.13, Example 3.14 (p.25); 6.1절 First examples of classical groups, 예 1 (p.36), Proposition 6.3 (p.37); 36절의 끝, Exercise 36.13 (p.187–188)"
    checked: original
    note: "Theorem 3.13 은 리 군의 닫힌 부분군이 닫힌 리 부분군이라는 진술이고, 증명은 Exercise 36.13 에 다섯 단계의 문제로 나누어 둔다. Proposition 6.3 은 고전적인 군에서 지수와 로그가 단위행렬 근처의 서로 역인 사상이라는 것으로, (2)를 그 군들에서 말한 것에 해당한다. Example 3.14 의 1 은 SL_n 이 GL_n 의 닫힌 리 부분군이라는 것이고 6.1절의 예 1 은 그 단위행렬 근방을 로그로 적는다. 예시 '행렬식이 1인 행렬의 근방' 과 겹친다. Example 3.14 의 2 는 기울기가 무리수인 원환면 안의 부분군이고 반례 '무리수 기울기로 감긴 부분군' 과 겹친다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], 노름 $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]], $\exp$는 [[matrix-exponential|행렬 지수]], 국소 로그 $\mathsf{L}_n$은 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. $G$와 $\operatorname{Lie}(G)$에는 $M_{n \times n}(F)$의 부분공간 위상을 준다.

$0 < r \le \frac{1}{10}$인 실수 $r$이 있어 다음 (1)–(3)이 성립한다.

1. (가까운 원소의 로그) $A \in G$이고 $\lVert A - I_n \rVert_F < \frac{r}{2}$이면 $\exp(X) = A$이고 $\lVert X \rVert_F \le r$인 $X \in \operatorname{Lie}(G)$가 정확히 하나 있다. 그 $X$는 $\mathsf{L}_n(A)$이고 $\lVert X \rVert_F \le 2\lVert A - I_n \rVert_F$이다.
2. (국소 위상동형)
   $$
   \begin{aligned}
   \mathcal{V} = \{&X \in \operatorname{Lie}(G) : \\
   &\lVert X \rVert_F \le r, \\
   &\lVert \exp(X) - I_n \rVert_F < \tfrac{r}{2}\}, \\
   \mathcal{W} = \{&A \in G : \\
   &\lVert A - I_n \rVert_F < \tfrac{r}{2}\}
   \end{aligned}
   $$
   로 두면 $\mathcal{V}$는 $\operatorname{Lie}(G)$의 열린집합이고, $\lVert X \rVert_F < \frac{r}{3}$인 $X \in \operatorname{Lie}(G)$를 모두 품으며, $\mathcal{W}$는 $G$의 열린집합이다. $\exp$를 $\mathcal{V}$로 제한한 함수는 $\mathcal{V}$에서 $\mathcal{W}$로의 위상동형사상이고, 그 역함수는 $\mathsf{L}_n$을 $\mathcal{W}$로 제한한 것이다.
3. (다른 원소의 근방) $B \in G$이면 $\{BA : A \in \mathcal{W}\}$는 $B$를 원소로 갖는 $G$의 열린집합이고, $X$에서의 값이 $B\exp(X)$인 함수는 $\mathcal{V}$에서 이 집합으로의 위상동형사상이다.

또 다음이 성립한다.

4. (작은 원소의 지수) $s > 0$이면 실수 $\varepsilon > 0$이 있어, $\lVert A - I_n \rVert_F < \varepsilon$인 모든 $A \in G$는 $\lVert X \rVert_F < s$인 $X \in \operatorname{Lie}(G)$에 대하여 $\exp(X)$ 꼴이다.
5. (리 대수가 근방을 정한다) $H$도 $F$ 위의 $n \times n$ 닫힌 행렬군이라 하자. $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$인 것은 정확히, 실수 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 모든 $A \in H$가 $G$에 속할 때이다. 따라서 $\operatorname{Lie}(H) = \operatorname{Lie}(G)$인 것은 정확히, 실수 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 행렬 $A$에 대해서는 $A \in H$와 $A \in G$가 같은 말일 때이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$. The Lie algebra $\operatorname{Lie}(G)$, the norm, the matrix exponential and the local logarithm $\mathsf{L}_n$ are those of the corresponding entries; $G$ and $\operatorname{Lie}(G)$ carry the subspace topology of $M_{n \times n}(F)$.

There is a real number $r$ with $0 < r \le \frac{1}{10}$ such that (1)–(3) hold.

1. (Logarithms of nearby elements) If $A \in G$ and $\lVert A - I_n \rVert_F < \frac{r}{2}$, then there is exactly one $X \in \operatorname{Lie}(G)$ with $\exp(X) = A$ and $\lVert X \rVert_F \le r$. It is $\mathsf{L}_n(A)$, and $\lVert X \rVert_F \le 2\lVert A - I_n \rVert_F$.
2. (Local homeomorphism) Put
   $$
   \begin{aligned}
   \mathcal{V} &= \{X \in \operatorname{Lie}(G) : \lVert X \rVert_F \le r, \\
   &\qquad \lVert \exp(X) - I_n \rVert_F < \tfrac{r}{2}\}, \\
   \mathcal{W} &= \{A \in G : \lVert A - I_n \rVert_F < \tfrac{r}{2}\}.
   \end{aligned}
   $$
   Then $\mathcal{V}$ is open in $\operatorname{Lie}(G)$ and contains every $X \in \operatorname{Lie}(G)$ with $\lVert X \rVert_F < \frac{r}{3}$, and $\mathcal{W}$ is open in $G$. The restriction of $\exp$ is a homeomorphism from $\mathcal{V}$ onto $\mathcal{W}$ whose inverse is the restriction of $\mathsf{L}_n$.
3. (Neighbourhoods of other elements) If $B \in G$, then $\{BA : A \in \mathcal{W}\}$ is an open subset of $G$ containing $B$, and the function whose value at $X$ is $B\exp(X)$ is a homeomorphism from $\mathcal{V}$ onto it.

Moreover:

4. (Exponentials of small elements) For every $s > 0$ there is a real $\varepsilon > 0$ such that every $A \in G$ with $\lVert A - I_n \rVert_F < \varepsilon$ has the form $\exp(X)$ with $X \in \operatorname{Lie}(G)$ and $\lVert X \rVert_F < s$.
5. (The Lie algebra determines a neighbourhood) Let $H$ be another $n \times n$ closed matrix group over $F$. Then $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$ if and only if there is a real $\varepsilon > 0$ such that every $A \in H$ with $\lVert A - I_n \rVert_F < \varepsilon$ belongs to $G$. Hence $\operatorname{Lie}(H) = \operatorname{Lie}(G)$ if and only if there is a real $\varepsilon > 0$ such that $A \in H$ and $A \in G$ are equivalent for all matrices $A$ with $\lVert A - I_n \rVert_F < \varepsilon$.
:::

## 직관

동네 지도는 평평한 종이입니다. 땅은 둥글지만 좁은 동네만 보면 종이 위의 점과 실제 장소가 하나씩 짝지어지고, 가까운 점은 가까운 장소에 대응합니다. 닫힌 부분군 정리는 닫힌 행렬군이 어디서나 이런 지도를 가진다는 말입니다. 종이는 벡터공간 $\operatorname{Lie}(G)$이고, 종이의 점을 실제 장소로 보내는 함수가 $\exp$입니다. (3)은 단위행렬 근처의 지도 한 장을 $B$를 곱해 옮기면 $B$ 근처의 지도가 된다는 것입니다.

놀라운 점은 가정이 "닫혀 있다" 하나뿐이라는 것입니다. $G$는 식 몇 개로 정해지지 않아도 되고 매끄러울 것을 요구하지도 않습니다. 그런데도 단위행렬 근처에서는 저절로 곧은 공간과 같은 모양이 됩니다. 먼지처럼 흩어지거나 끝없이 겹쳐 쌓인 모양은 나오지 않습니다.

증명에서 어려운 쪽은 "$\exp$의 상이 $G$에 든다"가 아니라 "$G$의 가까운 원소가 빠짐없이 $\exp$의 상이다"입니다. 가까운 원소를 $\operatorname{Lie}(G)$ 방향의 지수와 직교하는 방향의 지수의 곱으로 나누어 쓰면, 뒤의 것도 $G$의 원소가 됩니다. 앞의 보조정리가 그런 원소는 $I_n$뿐이라고 말해 주므로 $\operatorname{Lie}(G)$ 방향만 남습니다.

## 증명

:::idea
$P$를 $\operatorname{Lie}(G)$로의 직교사영이라 하고 $\Psi(Z) = \exp(PZ)\exp(Z - PZ) - I_n$을 본다. $\Psi$는 $O$ 근처에서 항등사상과 조금만 다르므로 $\Psi(Z) = A - I_n$을 풀 수 있다. $A \in G$이면 여공간 방향의 지수 $\exp(Z - PZ)$도 $G$에 들고, 그것이 작으므로 $Z - PZ = O$이다. 나머지는 이미 있는 국소 로그를 $\operatorname{Lie}(G)$로 제한하면 된다.
:::

:::hint
$A = \exp(PZ)\exp(Z - PZ)$이고 $A \in G$이면 $\exp(Z - PZ)$는 왜 $G$의 원소인가?
:::

:::hint
$\Psi(Z) - \Psi(W) - (Z - W)$를 어림할 때, $\exp(X) - X$의 두 값의 차가 $\lVert X - Y \rVert_F$의 작은 배수라는 것을 쓸 수 있게 항을 더하고 빼라.
:::

:::proof
$\mathfrak{L} = \operatorname{Lie}(G)$로 쓴다. $M_{n \times n}(F)$를 실벡터공간으로 보고 행렬 공간의 노름과 거리의 (1)의 (iv)의 실내적을 준다. 그 노름은 $\lVert \cdot \rVert_F$이고, 이 실벡터공간은 [[dimension|유한차원]]이다([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (5)). $P$를 $\mathfrak{L}$로의 [[orthogonal-projection|직교사영]]이라 하자. [[orthogonal-complement|직교 여공간]]의 (3)에 의해 $P$는 모든 $Z$에서 정해지고 $Z - PZ \in \mathfrak{L}^\perp$이다. $P$는 선형이고, 같은 항목의 (6)에 의해 $Z$에서의 값이 $Z - PZ$인 함수도 직교사영이므로, 직교사영의 (5)에 의해
$$
\begin{aligned}
\lVert PZ \rVert_F &\le \lVert Z \rVert_F, \\
\lVert Z - PZ \rVert_F &\le \lVert Z \rVert_F
\end{aligned}
$$
이다.

**첫째 단계: $\Psi$는 항등사상에 가깝다.** $\Psi(Z) = \exp(PZ)\exp(Z - PZ) - I_n$이라 하자. $\Psi(O) = O$이다. $\lVert Z \rVert_F \le \frac{1}{10}$이고 $\lVert W \rVert_F \le \frac{1}{10}$이면
$$
\begin{aligned}
&\lVert (\Psi(Z) - Z) - (\Psi(W) - W) \rVert_F \\
&\quad \le \tfrac{1}{2}\lVert Z - W \rVert_F
\end{aligned}
$$
임을 보인다. $A = PZ$, $B = Z - PZ$, $A' = PW$, $B' = W - PW$라 하고, $\mathsf{e}(X) = \exp(X) - X$로 쓰자. 네 행렬의 노름은 $\frac{1}{10}$ 이하이고, $A - A' = P(Z - W)$와 $B - B' = (Z - W) - P(Z - W)$의 노름은 $d = \lVert Z - W \rVert_F$ 이하이다. $Z = A + B$이고 $W = A' + B'$이므로
$$
\begin{aligned}
&(\Psi(Z) - Z) - (\Psi(W) - W) \\
&= \exp(A)\exp(B) \\
&\quad - \exp(A')\exp(B') \\
&\quad - (A - A') - (B - B') \\
&= (\mathsf{e}(A) - \mathsf{e}(A'))\exp(B) \\
&\quad + (A - A')(\exp(B) - I_n) \\
&\quad + \exp(A')(\mathsf{e}(B) - \mathsf{e}(B')) \\
&\quad + (\exp(A') - I_n)(B - B')
\end{aligned}
$$
이다. 마지막 식을 전개하면 앞의 두 줄은 $\exp(A)\exp(B) - \exp(A')\exp(B) - (A - A')$이고, 뒤의 두 줄은 $\exp(A')\exp(B) - \exp(A')\exp(B') - (B - B')$이다.

$\mu = \exp(\frac{1}{10})$이라 하자. [[exponential-estimates|행렬 지수의 어림]]의 (4)의 (iii)에 의해 $\mathsf{e}(A) - \mathsf{e}(A')$과 $\mathsf{e}(B) - \mathsf{e}(B')$의 노름은 $(\mu - 1)d$ 이하이고, (3)에 의해 $\exp(B) - I_n$과 $\exp(A') - I_n$의 노름은 $\mu - 1$ 이하이다. 그 항목의 (2)와 행렬 공간의 노름과 거리의 (2)의 (i)을 함께 쓰면 네 항의 노름은 차례로 $\mu(\mu - 1)d$, $(\mu - 1)d$, $\mu(\mu - 1)d$, $(\mu - 1)d$ 이하이다. 그 합은 $2(\mu - 1)(\mu + 1)d = 2(\mu^2 - 1)d$이고, (5)에 의해 $\mu^2 = \exp(\frac{1}{5}) \le \frac{5}{4}$이므로 $\frac{1}{2}d$ 이하이다.

**둘째 단계: $r$을 정하고 (1)을 보인다.** [[small-directions-lemma|여공간 방향으로는 가까운 원소가 없다]]의 (2)의 $\varepsilon$을 하나 잡고
$$
r = \min\bigl\{\tfrac{1}{10},\ \tfrac{\varepsilon}{2}\bigr\}
$$
이라 하자. 첫째 단계에 의해 $\Psi$를 $\lVert Z \rVert_F \le r$인 $Z$ 전체로 제한한 함수는 [[near-identity-map-lemma|항등사상에 가까운 사상의 국소 역]]의 가정을 만족한다.

$A \in G$이고 $\lVert A - I_n \rVert_F < \frac{r}{2}$라 하자. 그 항목의 (3)에 의해 $\Psi(Z) = A - I_n$이고 $\lVert Z \rVert_F \le r$인 $Z$가 있다. 곧 $A = \exp(PZ)\exp(Z - PZ)$이다. $PZ \in \mathfrak{L}$이므로 $\exp(PZ) \in G$이고, $\exp(Z - PZ) = \exp(PZ)^{-1}A \in G$이다. $Z - PZ \in \mathfrak{L}^\perp$이고 $\lVert Z - PZ \rVert_F \le r < \varepsilon$이므로, $\varepsilon$의 성질에 의해 $Z - PZ = O$이다. 따라서 $Z = PZ \in \mathfrak{L}$이고 $A = \exp(Z)$이다.

$\lVert A - I_n \rVert_F < \frac{1}{20} < \frac{1}{6}$이고 $\lVert Z \rVert_F \le \frac{1}{10} < \frac{1}{3}$이므로 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 (1)의 유일성에 의해 $Z = \mathsf{L}_n(A)$이고, 노름이 $r$ 이하이면서 지수가 $A$인 행렬은 $Z$뿐이다. 그 항목의 (2)에 의해 $\lVert Z \rVert_F \le 2\lVert A - I_n \rVert_F$이다.

**(2)의 증명.** 국소 로그의 (3)의 (ii)의 두 집합을 여기서 $V_0$, $W_0$으로 쓰자. $V_0$은 $M_{n \times n}(F)$의 열린집합이고 $\exp$는 $V_0$에서 $W_0$으로의 위상동형사상이며 그 역함수는 $\mathsf{L}_n$이다. $r \le \frac{1}{10}$이므로 $\mathcal{V} \subseteq V_0$이고 $\mathcal{W} \subseteq W_0$이다. $X \in V_0$이고 $\lVert \exp(X) - I_n \rVert_F < \frac{r}{2}$이면 국소 로그의 (4)와 (2)에 의해 $\lVert X \rVert_F = \lVert \mathsf{L}_n(\exp(X)) \rVert_F < r$이다. 따라서
$$
\begin{aligned}
\mathcal{V} = \{&X \in \mathfrak{L} \cap V_0 : \\
&\lVert \exp(X) - I_n \rVert_F < \tfrac{r}{2}\}
\end{aligned}
$$
이고, $\exp$와 노름이 연속이므로 $\mathcal{V}$는 $\mathfrak{L}$의 열린집합이다. $X \in \mathfrak{L}$이고 $\lVert X \rVert_F < \frac{r}{3}$이면 국소 로그의 (3)의 (i)에서 $Y = O$로 두어 $\lVert \exp(X) - I_n \rVert_F \le \frac{3}{2}\lVert X \rVert_F < \frac{r}{2}$이므로 $X \in \mathcal{V}$이다. $\mathcal{W}$가 $G$의 열린집합인 것은 정의에서 바로 나온다.

$X \in \mathcal{V}$이면 $\exp(X) \in G$이므로 $\exp(X) \in \mathcal{W}$이다. $A \in \mathcal{W}$이면 (1)에 의해 $\mathsf{L}_n(A) \in \mathcal{V}$이고 $\exp(\mathsf{L}_n(A)) = A$이다. 따라서 위상동형사상 $V_0 \to W_0$은 $\mathcal{V}$를 $\mathcal{W}$로 옮기는 전단사로 제한되고, 제한한 함수와 그 역함수는 연속이다.

**(3)의 증명.** $A$에서의 값이 $BA$인 함수 $G \to G$는 위상동형사상이다([[closed-matrix-group|닫힌 행렬군]]의 (5)의 (ii)). (2)의 위상동형사상과 합성하면 된다. $I_n \in \mathcal{W}$이므로 $B$는 이 집합의 원소이다.

**(4)의 증명.** $\varepsilon = \frac{1}{2}\min\{r, s\}$로 두면 (1)에 의해 $A = \exp(X)$이고 $\lVert X \rVert_F \le 2\lVert A - I_n \rVert_F < s$인 $X \in \mathfrak{L}$이 있다.

**(5)의 증명.** $\operatorname{Lie}(H) \subseteq \mathfrak{L}$이라 하자. $H$에 (4)를 $s = 1$로 쓴 $\varepsilon$을 잡으면, $\lVert A - I_n \rVert_F < \varepsilon$인 $A \in H$는 $X \in \operatorname{Lie}(H) \subseteq \mathfrak{L}$에 대한 $\exp(X)$이므로 $G$에 속한다. 거꾸로 그런 $\varepsilon$이 있다고 하고 $X \in \operatorname{Lie}(H)$, $t$를 실수라 하자. $h$에서의 값이 $\exp(hX)$인 함수는 $0$에서 연속이므로 $\lVert \exp((t/m)X) - I_n \rVert_F < \varepsilon$인 자연수 $m$이 있다. $\exp((t/m)X) \in H$이므로 이것은 $G$의 원소이고, 그 $m$제곱인 $\exp(tX)$도 $G$의 원소이다. 따라서 $X \in \mathfrak{L}$이다. 마지막 문장은 앞의 것을 두 방향으로 쓰고 두 $\varepsilon$ 가운데 크지 않은 것을 잡은 것이다.
:::

## 예시와 반례

:::example[평면의 회전군에서 본 지도]
$G = \operatorname{SO}(2)$이면 $\operatorname{Lie}(G)$는 $X_\theta = \begin{pmatrix} 0 & -\theta \\ \theta & 0 \end{pmatrix}$ 전체이고 $\exp(X_\theta)$는 각이 $\theta$인 회전입니다. $\theta$를 $0$ 근처로 제한하면 회전과 각이 하나씩 짝지어지고, 각은 회전에 따라 연속으로 정해집니다. $\theta$를 모든 실수로 두면 $2\pi$만큼 다른 두 각이 같은 회전을 주므로 짝이 깨집니다. 정리가 근방에 대해서만 말하는 까닭입니다.
:::

:::example[행렬식이 1인 행렬의 근방]
$SL_2(\mathbb{R})$의 원소는 성분 네 개가 $ad - bc = 1$이라는 이차식을 만족합니다. (2)에 의해 단위행렬 근처의 원소는 $\operatorname{tr} X = 0$이라는 일차식을 만족하는 $X$, 곧 실수 세 개로 적을 수 있습니다. 굽은 집합을 곧은 집합으로 펼친 것입니다.
:::

:::counterexample[무리수 기울기로 감긴 부분군]
$a$가 무리수일 때 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (5)의 $H_a$는 닫혀 있지 않습니다. $H_a$의 원소 가운데 $(1, 1)$ 성분이 $1$인 것은 정확히 정수 $k$에 대한 $\operatorname{diag}(1, \exp(2\pi iak))$입니다. $a$가 무리수이므로 $k$가 다르면 $\exp(2\pi iak)$도 다릅니다. 원 위의 서로 다른 점이 끝없이 많으므로 그 가운데 아주 가까운 두 점이 있고, 둘의 비는 $1$과 다르면서 $1$에 아주 가깝습니다. 그런 원소의 국소 로그는 $\beta \ne 0$인 실수 $\beta$에 대한 $X = \operatorname{diag}(0, i\beta)$입니다. $t = \frac{\pi}{\beta}$이면 $\exp(tX) = \operatorname{diag}(1, -1)$인데, 이것이 $H_a$에 들려면 $2ak$가 홀수인 정수 $k$가 있어야 하고 그러면 $a$가 유리수입니다. 따라서 모든 $t$에서 $\exp(tX) \in H_a$인 것은 아니고, (1)이 깨집니다.
:::

:::counterexample[단위행렬에서 먼 원소]
(1)을 $G$의 모든 원소로 넓힐 수는 없습니다. $\operatorname{O}(2)$의 원소 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$은 행렬식이 $-1$이지만, $X \in \mathfrak{so}(2)$이면 $\det \exp(X) = 1$이므로 이 원소는 어떤 $\exp(X)$와도 같지 않습니다.
:::

## 확인 질문

:::check[$n \times n$ 직교행렬이 단위행렬에 충분히 가까우면 행렬식은 얼마인가?]
$1$입니다. $\operatorname{O}(n)$과 $\operatorname{SO}(n)$의 리 대수가 같으므로 (5)에 의해 단위행렬 근처에서 두 군은 같습니다. 행렬식이 연속이고 직교행렬의 행렬식이 $1$이나 $-1$뿐이라는 것으로도 알 수 있습니다.
:::

:::check[모든 닫힌 행렬군에 한꺼번에 통하는 $r$을 잡을 수 있는가?]
잡을 수 없습니다. 자연수 $k$에 대하여 $G_k = \{(\exp(j/k)) : j \in \mathbb{Z}\}$는 $GL_1(\mathbb{R})$의 닫힌 부분군이고 $\operatorname{Lie}(G_k) = \{O\}$입니다. (1)이 성립하려면 $\lVert A - I_1 \rVert_F < \frac{r}{2}$인 $A \in G_k$가 $I_1$뿐이어야 하므로 $\frac{r}{2} \le \exp(1/k) - 1$입니다. $k$가 커지면 오른쪽은 $0$에 가까워집니다. 증명에서 $r$이 $G$에 따라 달라지는 곳은 $\varepsilon$입니다.
:::
