---
title: 잠김과 매장
title_en: "Immersions and Embeddings"
aliases: ["잠김", "매장", "immersion", "embedding"]
kind: theorem
field: low-dimensional-topology
msc: ["57R42", "57R40"]
level: undergrad
summary: "미분이 점마다 단사인 매끄러운 사상을 잠김, 잠김이면서 상 위로의 위상동형사상인 것을 매장이라 한다. 잠김의 국소 꼴, 매장의 상이 다양체이고 매장은 상 위로의 미분동형이라는 것, 콤팩트이면 단사인 잠김이 매장이라는 것을 증명하고, 단사인 잠김이지만 상이 다양체가 아닌 예를 든다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, homeomorphism, compact-space, extension-to-a-basis, hausdorff-space, continuous-image-of-compact]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Corollary 1.3, p. 24–25; Lemma 2.4, Example 2.5, p. 43; 2.3, Proposition 2.12, p. 49; Lemma 5.2, p. 100–101"
    checked: original
    note: "출처는 유클리드 공간의 열린집합에서 잠김의 국소 꼴을 Corollary 1.3 으로, 단사인 잠김이 상 위로의 위상동형사상이면 상이 다양체라는 것을 Lemma 2.4 로 준다. 다양체 사이의 사상의 잠김과 매장은 2.3절에서 정하는데, 출처의 매장은 상 위로의 미분동형인 사상이고 Proposition 2.12 (3)이 이것을 잠김이면서 상 위로의 위상동형사상인 것과 같다고 한다. 이 항목은 뒤의 것을 정의로 삼고 앞의 것을 (2)로 얻는다. 매장의 상이 다양체라는 것은 출처의 Proposition 2.12 (2)이고, 이 항목의 (3)은 출처의 Lemma 5.2 에 해당한다. 단사인 잠김이 매장이 아닌 예로 출처는 Example 2.5 에서 원환면을 무리수 기울기로 감는 직선을 들고, 이 항목의 (4)는 평면 곡선을 든다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Proposition 1.3.1, p. 6; Theorem 1.4.1, p. 8"
    checked: original
    note: "Proposition 1.3.1 이 잠김의 국소 꼴이다. 출처는 콤팩트 다양체를 유클리드 공간에 매장하는 정리의 증명에서 콤팩트이면 단사인 잠김이 상 위로의 위상동형사상이라는 것을 쓴다. 이 항목의 (3)에 해당한다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, B Simple curves, Exercise 1.2 (b), p.11, curves.tex:76–78; Semisolutions 1.2, p.185, sol-new.tex:18"
    checked: original
    note: "열린구간에서 평면으로 가는 연속인 단사로서 상이 단순곡선이 아닌 것을 찾으라는 연습문제이고, 풀이는 숫자 8 이나 9 의 꼴을 든다. (4)는 한 끝이 곡선의 다른 점에 한없이 가까워지는 같은 발상의 예이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 미분 $d_pf$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이며, $f : M \to P$는 매끄럽다.

**잠김과 매장.** 모든 $p \in M$에서 $d_pf : T_pM \to T_{f(p)}P$가 단사이면 $f$를 **잠김**(immersion)이라 한다. $f$가 잠김이고 $x$에서의 값이 $f(x)$인 함수 $M \to f(M)$이 [[homeomorphism|위상동형사상]]이면 $f$를 **매장**(embedding)이라 한다. $f(M)$에는 $\mathbb{R}^{N'}$의 부분공간위상을 준다.

다음이 성립한다.

1. (국소 꼴) $m \ge 1$이고 $p \in M$에서 $d_pf$가 단사라 하자. 그러면 $m \le n$이고, $p$ 근방의 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$과 $f(p)$ 근방의 $P$의 국소 매개화 $\varphi : V \to \mathbb{R}^{N'}$이 있어 모든 $u \in U$에서 $\iota(u) \in V$이고 $f(\psi(u)) = \varphi(\iota(u))$이다. 여기서 $\iota(u)$는 앞의 $m$개 성분이 $u$의 성분이고 나머지 $n - m$개 성분이 $0$인 $\mathbb{R}^n$의 원소이다. 특히 $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 $f|_{M_0}$는 매장이다.
2. (매장의 상) $f$가 매장이면 $f(M)$은 $m$차원 다양체이고, $x$에서의 값이 $f(x)$인 함수 $M \to f(M)$은 매끄러운 미분동형이다. 거꾸로 $X \subseteq P$가 다양체이고 $h : M \to X$가 매끄러운 미분동형이면, $h$를 $P$로의 사상으로 본 것은 매장이다.
3. (콤팩트일 때) $M$이 [[compact-space|콤팩트]]이고 $f$가 단사인 잠김이면 $f$는 매장이다.
4. (단사인 잠김이 매장은 아닌 예) $M = \{te_1 : t > -1\} \subseteq \mathbb{R}^1$이고 $f : M \to \mathbb{R}^2$를
   $$
   f(te_1) = (t^2 - 1,\ t^3 - t)
   $$
   로 정하자. $M$은 $1$차원 다양체이고 $f$는 단사인 잠김이지만 매장이 아니며, $f(M)$은 $0$ 이상인 어떤 정수 $d$에 대해서도 $d$차원 다양체가 아니다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $P \subseteq \mathbb{R}^{N'}$ be manifolds of dimensions $m$ and $n$ and let $f : M \to P$ be smooth. If $d_pf$ is injective for every $p \in M$, $f$ is an **immersion**. If moreover $f : M \to f(M)$ is a homeomorphism, $f$ is an **embedding**.

1. (Local form) Let $m \ge 1$ and let $d_pf$ be injective. Then $m \le n$ and there are local parametrizations $\psi : U \to \mathbb{R}^N$ of $M$ near $p$ and $\varphi : V \to \mathbb{R}^{N'}$ of $P$ near $f(p)$ with $\iota(u) \in V$ and $f(\psi(u)) = \varphi(\iota(u))$ for all $u \in U$, where $\iota(u) \in \mathbb{R}^n$ has the entries of $u$ first and then $n - m$ zeros. In particular $f$ restricts to an embedding of some relatively open $M_0 \subseteq M$ containing $p$.
2. (The image of an embedding) If $f$ is an embedding, $f(M)$ is an $m$-dimensional manifold and $f : M \to f(M)$ is a smooth diffeomorphism. Conversely, if $X \subseteq P$ is a manifold and $h : M \to X$ is a smooth diffeomorphism, then $h$ viewed as a map to $P$ is an embedding.
3. (Compact domain) If $M$ is compact and $f$ is an injective immersion, then $f$ is an embedding.
4. (An injective immersion that is not an embedding) Let $M = \{te_1 : t > -1\} \subseteq \mathbb{R}^1$ and $f(te_1) = (t^2 - 1, t^3 - t)$. Then $M$ is a $1$-dimensional manifold and $f : M \to \mathbb{R}^2$ is an injective immersion, but it is not an embedding, and $f(M)$ is not a $d$-dimensional manifold for any integer $d \ge 0$.
:::

## 직관

잠김은 $M$을 $P$ 안에 구기지 않고 넣는 사상입니다. 어느 접벡터도 $0$으로 눌리지 않으므로 점의 근방만 보면 $M$의 모양이 그대로 들어갑니다. 그러나 멀리 떨어진 두 곳이 겹치거나, 겹치지는 않더라도 한 끝이 다른 곳에 한없이 가까워질 수 있습니다. 매장은 이런 일까지 막은 것입니다. 상 $f(M)$에서 가까운 점은 $M$에서도 가까워야 합니다.

매장이면 상이 다양체이고 $f$는 $M$과 상을 같은 것으로 보게 해 줍니다. $M$이 콤팩트이면 한없이 가까워지는 끝이 없으므로 단사인 것만 확인하면 됩니다.

## 증명

:::idea
(1)은 매개화로 옮긴 사상의 상에 없는 방향을 새 좌표로 더해 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로 가는 사상을 만들고 역함수 정리를 쓴다. (2)는 $M$의 국소 매개화 뒤에 $f$를 합성한 것이 $f(M)$의 국소 매개화라는 것이다. (3)은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 단사는 상 위로의 위상동형사상이라는 것이다.
:::

:::hint
(4)에서 $t$가 $-1$로 갈 때 $f(te_1)$은 어디로 가는가? 그 점은 다른 어떤 $t$에서의 값인가?
:::

:::proof
**(1).** $d_pf$가 단사이므로 $1 \le m \le n$이다. $f(p)$ 근방의 $P$의 국소 매개화 $\varphi_0 : V_0 \to \mathbb{R}^{N'}$과, $f(\psi(U_0)) \subseteq \varphi_0(V_0)$인 $p$ 근방의 $M$의 국소 매개화 $\psi : U_0 \to \mathbb{R}^N$을 잡고 $\psi(u_0) = p$라 하자. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)에 의해 $\hat{f} = \varphi_0^{-1} \circ f \circ \psi : U_0 \to V_0$은 매끄럽고 $D\hat{f}(u_0) : \mathbb{R}^m \to \mathbb{R}^n$은 계수가 $m$이므로 단사이다. $D\hat{f}(u_0)e_1, \dots, D\hat{f}(u_0)e_m$에 $b_{m+1}, \dots, b_n$을 이어 붙여 $\mathbb{R}^n$의 기저를 만들고([[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2). $m = n$이면 붙이는 것이 없다), $\pi : \mathbb{R}^n \to \mathbb{R}^m$을 앞의 $m$개 성분을 취하는 선형사상이라 하자.
$$
\begin{aligned}
G(y) &= \hat{f}(\pi(y)) \\
&\quad + y_{m+1}b_{m+1} + \cdots + y_nb_n
\end{aligned}
$$
으로 정한 사상 $G$는 열린집합 $\{y \in \mathbb{R}^n : \pi(y) \in U_0\}$에서 $\mathbb{R}^n$으로 가고 매끄럽다. $DG(\iota(u_0))$은 $e_1, \dots, e_n$을 위의 기저로 보내므로 가역이고, $G(\iota(u_0)) = \hat{f}(u_0) \in V_0$이다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $\iota(u_0)$을 품고 $G(V) \subseteq V_0$인 열린집합 $V$가 있어 $G : V \to G(V)$는 열린집합 사이의 매끄러운 미분동형이다. $\varphi = \varphi_0 \circ G|_V$는 $P$에서 열린집합 $\varphi_0(G(V))$ 위로의 매끄러운 미분동형이므로 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)에 의해 $P$의 국소 매개화이다. $U = \{u \in U_0 : \iota(u) \in V\}$로 줄이면 $u \in U$에서
$$
\varphi(\iota(u)) = \varphi_0(\hat{f}(u)) = f(\psi(u))
$$
이다.

$M_0 = \psi(U)$로 둔다. $M_0$ 위에서 $f = \varphi \circ \iota \circ \psi^{-1}$이고 세 사상은 모두 상 위로의 위상동형사상이므로 $f|_{M_0}$도 그렇다. $x = \psi(u) \in M_0$이면 $d_xf \circ D\psi(u) = D\varphi(\iota(u)) \circ \iota$는 단사이고 $D\psi(u)$의 상은 $T_xM$이므로 $d_xf$는 단사이다.

**(2).** $f$가 매장이라 하고 $X = f(M)$으로 쓴다. $M = \emptyset$이면 분명하다. $m = 0$이면 $M$의 한 점 집합은 $M$에서 열려 있고, $f : M \to X$가 위상동형사상이므로 $X$의 한 점 집합은 모두 $X$에서 열려 있다. 따라서 $X$는 $0$차원 다양체이고([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)), 점마다 상수 사상을 연장으로 잡으면 $f^{-1} : X \to M$은 매끄럽다.

$m \ge 1$이고 $p \in M$이라 하자. $p$ 근방의 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$에 대하여 $\chi = f \circ \psi : U \to \mathbb{R}^{N'}$은 매끄럽고, $D\chi(u) = d_{\psi(u)}f \circ D\psi(u)$는 단사이다. $\chi(U) = f(\psi(U))$는 $X$에서 열려 있고 $\chi : U \to \chi(U)$는 위상동형사상이다. 따라서 $\chi$는 $f(p)$ 근방의 $X$의 $m$차원 국소 매개화이고, 국소 매개화, 그래프, 방정식의 (1)에 의해 $X$는 $m$차원 다양체이다. 같은 항목의 (3)에 의해 $\chi^{-1} : \chi(U) \to U$는 매끄러우므로 $\chi(U)$ 위에서 $f^{-1} = \psi \circ \chi^{-1}$도 매끄럽고, 부분집합 위의 매끄러운 사상의 (7)에 의해 $f^{-1} : X \to M$은 매끄럽다.

거꾸로 $h : M \to X$가 매끄러운 미분동형이면 $h$는 위상동형사상이고, 다양체 사이의 사상의 미분의 (4)에 의해 $d_ph : T_pM \to T_{h(p)}X$는 동형사상이다. $T_{h(p)}X \subseteq T_{h(p)}P$이고 $h$를 $P$로의 사상으로 보아도 미분의 값은 같으므로 $d_ph$는 단사이다.

**(3).** $f(M)$은 [[hausdorff-space|하우스도르프 공간]]이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (ii)에 의해 $f : M \to f(M)$은 위상동형사상이다.

**(4).** $M$은 $\mathbb{R}^1$의 열린집합이므로 $1$차원 다양체이다. $d_{te_1}f(e_1) = (2t, 3t^2 - 1)$이고, $t = 0$이면 $(0, -1)$이므로 이 벡터는 영벡터가 되지 않는다. 따라서 $f$는 잠김이다. $x = f(te_1)$이면 $x_2 = tx_1$이다. $x_1 \ne 0$이면 $t = x_2x_1^{-1}$이고, $x_1 = 0$이면 $t^2 = 1$이고 $t > -1$이므로 $t = 1$이다. 따라서 $f$는 단사이고, $X = f(M)$의 점 가운데 첫째 성분이 $0$인 것은 $f(e_1) = (0, 0)$뿐이다.

$X$가 $d$차원 다양체라 하자. $s \ne 0$이면 $(0, s) \notin X$이므로 $X$는 $\mathbb{R}^2$의 열린집합이 아니고 $d \ne 2$이다. $t$가 $1$로 갈 때 $t \ne 1$이면 $f(te_1) \ne (0, 0)$이고 $f(te_1)$은 $(0, 0)$으로 수렴하므로 $d \ne 0$이다. $d = 1$이라 하자. $f : M \to X$는 $1$차원 다양체 사이의 매끄러운 사상이고 $d_{e_1}f$는 단사이므로 동형사상이다. 다양체 사이의 사상의 미분의 (5)에 의해 $e_1 \in M_0 \subseteq \{te_1 : t > 0\}$이고 $f(M_0)$이 $X$에서 열린집합인 $M_0$가 있다. 자연수 $k$에 대하여 $t_k = -1 + 1/k$라 하면 $f(t_ke_1)$은 $(0, 0)$으로 수렴하므로 $k$가 크면 $f(t_ke_1) \in f(M_0)$이다. $f$가 단사이므로 $t_ke_1 \in M_0$이고 $t_k > 0$인데, $t_k \le 0$이므로 어긋난다. 따라서 $X$는 다양체가 아니고, (2)에 의해 $f$는 매장이 아니다.
:::

## 예시와 반례

:::example[직선을 원에 감기와 나선으로 펴기]
$f(te_1) = (\cos t, \sin t)$로 정한 $f : \mathbb{R}^1 \to \mathbb{R}^2$는 잠김이지만 단사가 아니므로 매장이 아닙니다. 셋째 성분을 더해 $g(te_1) = (\cos t, \sin t, t)$로 정하면 $g$는 매장입니다. 상 위에서 셋째 성분을 읽는 사상이 연속인 역함수를 주기 때문입니다. 상은 $1$차원 다양체인 나선입니다.
:::

:::counterexample[단사이고 위상동형이어도 잠김이 아닐 수 있다]
$f(te_1) = t^3e_1$로 정한 $f : \mathbb{R}^1 \to \mathbb{R}^1$은 $\mathbb{R}^1$에서 자신 위로의 위상동형사상이지만 $d_{0}f$가 영사상이므로 잠김이 아니고, 따라서 매장이 아닙니다. 상은 다양체 $\mathbb{R}^1$이지만 역함수는 매끄럽지 않습니다.
:::

## 확인 질문

:::check[$f$가 매장이고 $f(M)$이 $P$에서 닫힌집합이 아닐 수 있는가?]
있습니다. $M = \{te_1 : 0 < t < 1\}$에서 $\mathbb{R}^1$로 가는 포함사상은 매장이고 상은 $\mathbb{R}^1$에서 닫혀 있지 않습니다. 매장의 정의는 상이 닫혀 있을 것을 요구하지 않습니다. $M$이 콤팩트이면 상은 콤팩트이므로 닫혀 있습니다.
:::

:::check[(4)의 $M$을 $\{te_1 : -1/2 < t < 2\}$로 줄이면 $f$는 매장인가?]
매장입니다. $f(te_1)$의 첫째 성분이 $0$인 $t$는 $1$뿐이고, $t$가 $-1/2$이나 $2$에 가까워질 때의 값은 $(0, 0)$에서 떨어져 있습니다. $-1/2 \le t \le 2$에서도 $f$는 단사이고 이 닫힌구간은 콤팩트이므로 $f$는 그 상 위로의 위상동형사상이며, 열린구간으로 제한해도 그렇습니다.
:::
