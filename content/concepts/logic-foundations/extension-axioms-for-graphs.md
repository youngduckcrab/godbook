---
title: 그래프의 확장 공리
title_en: Extension axioms for graphs
aliases: [확장 공리, 확장 성질, 맞는 꼭짓점, extension axiom, extension property, correctly joined vertex, theory of the random graph]
kind: definition
field: logic-foundations
msc: ["03C13", "05C63"]
level: undergrad
summary: 서로소인 유한 집합 U, W 를 무엇으로 잡아도 U 의 모든 꼭짓점과 인접하고 W 의 어느 꼭짓점과도 인접하지 않은 꼭짓점이 바깥에 있다는 것을 U 와 W 의 크기마다 한 문장으로 적는다. 이 문장을 모두 참으로 만드는 그래프 구조는 무한하고 그런 꼭짓점도 무한히 많다는 것, 크기가 같은 U, W 만 보아도 충분하다는 것, 인접과 비인접을 바꾸면 U 와 W 의 역할이 바뀐다는 것을 보인다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, theory-and-elementary-equivalence, sentences-about-size, finitely-axiomatizable-class, orders-and-graphs-as-structures, graph, graph-homogeneous-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, number-of-subsets-of-given-size, set-operations]
sources:
  - ref: cameron-random-graph
    loc: "1.1 Introduction 절, 성질 (∗)와 그 다음 문단, p.1; 1.3 Indestructibility 절, Proposition 1 과 Proposition 5, p.4–6; 1.5 Homogeneity and categoricity 절, Proposition 11 의 증명, p.9"
    checked: original
    note: "출처의 (∗)는 서로 다른 유한 개의 꼭짓점 u₁, …, u_m, v₁, …, v_n 마다 u 들과 모두 인접하고 v 들과는 인접하지 않은 z 가 있다는 성질이고, 그런 z 를 'correctly joined' 라 부른다. p.9 에서 이것을 문장 σ_{m,n} 들로 옮긴다. 이 항목의 Ext_{m,n} 이 그것인데, p.9 의 문장은 u_i ≠ v_j 만 가정하고 z ≠ v_j 를 적지 않는다. p.1 은 z 가 주어진 꼭짓점들과 모두 다르다는 것을 까닭으로 (∗)를 만족하는 그래프가 무한하다고 적는다. (3)의 무한히 많다는 것은 Proposition 1 의 앞부분이고(출처는 그 집합이 유도하는 부분그래프도 다룬다. 확인 질문 '$T_{\\mathrm{rg}}$의 모형에서 어떤 두 꼭짓점과도 동시에 인접한 꼭짓점이 있는가? 몇 개 있는가?'는 u 가 둘이고 v 가 없는 경우이다), (5)는 (∗)가 여그래프에서 그대로라는 Proposition 5 의 까닭을 m, n 마다 나눈 것이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, relational.tex:222–234"
    checked: original
    note: "출처는 그래프의 이론에 꼭짓점이 둘 이상이라는 문장 nt 와, 자연수 n 마다 x₁, …, x_n 과 y₁, …, y_n 에 대한 문장 r_n 을 더한 것을 random graph 의 이론 T_rg 라 하고, 그 모형을 random graph 라 부른다. r_n 은 x_i ≠ y_j 만 가정하므로 x 들 사이의 되풀이를 허락한다. 한쪽 집합이 공집합인 경우는 모형이 무한하다는 데서 원소를 더해 얻는다고 적는다(233–234행). 이 항목은 처음부터 m, n ≥ 0 을 모두 넣어 T_rg 를 정하고, (4)에서 m = n 인 것만으로도 모형이 같음을 보인다. 무작위 그래프라는 이름은 확률공간에 쓰므로 모형의 이름으로 쓰지 않는다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "6.1절, Definition 6.5 와 Lemma 6.7 의 증명, p.32"
    checked: original
    note: "출처의 k-extension property 는 |X ∪ Y| ≤ k 인 서로소인 X, Y 마다 X 의 꼭짓점과 모두 인접하고 Y 의 꼭짓점과 인접하지 않은 z ∉ X ∪ Y 가 있다는 것이다. m + n ≤ k 인 Ext_{m,n} 을 모두 말한 것과 같다. Lemma 6.7 의 증명은 k 에서 성립하면 더 작은 값에서도 성립한다고 적는다. (2)가 이것에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
변수와 $\doteq$는 [[first-order-language|1차 언어]]의 것이고, 논리식의 화면 표기와 $\top$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $n$-논리식, 유한 연언 $\bigwedge$, $\forall x_1 \cdots \forall x_n A$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "같은 모형을 갖는다"는 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 것이다. $\mathrm{Dis}_k$와 $A_{\ge n}$은 [[sentences-about-size|크기를 말하는 문장]]의 것이다. 그래프의 언어 $L_{\mathrm{gr}} = \{\tilde{R}\}$, 그래프의 이론 $T_{\mathrm{gr}}$, 그 모형에서 두 원소가 인접한다는 말, 그래프를 구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이다. 유한집합과 무한집합은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $m$, $n$은 $0$ 이상인 정수이다.

**맞는 꼭짓점.** $\mathfrak{M}$이 정의역이 $D$인 $T_{\mathrm{gr}}$의 모형이고 $U$, $W$가 $D$의 서로소인 부분집합이라 하자. $z \in D - (U \cup W)$가 $U$의 모든 원소와 인접하고 $W$의 어느 원소와도 인접하지 않을 때 $z$를 $\mathfrak{M}$에서 $(U, W)$에 **맞는 꼭짓점**(correctly joined vertex)이라 한다. $U$나 $W$는 공집합이어도 된다.

**확장 공리.** $k = m + n$이라 하자. $1 \le i \le m$이면 $B_i$를 $x_i \mathrel{\tilde{R}} x_{k+1}$로, $m < i \le k$이면 $B_i$를 $(\neg\, x_i \mathrel{\tilde{R}} x_{k+1} \land \neg\, x_i \doteq x_{k+1})$로 두고
$$
\begin{aligned}
&\mathrm{Ext}_{m,n} = \forall x_1 \cdots \forall x_k \\
&\quad \Bigl(\mathrm{Dis}_k \to \exists x_{k+1} \textstyle\bigwedge_{i=1}^{k} B_i\Bigr)
\end{aligned}
$$
로 정한다. $k = 0$이면 $\mathrm{Dis}_0$은 $\top$으로 읽는다. 곧 $\mathrm{Ext}_{0,0} = (\top \to \exists x_1 \top)$이다. $L_{\mathrm{gr}}$-문장 $\mathrm{Ext}_{m,n}$들을 **확장 공리**(extension axiom)라 하고
$$
\begin{aligned}
&T_{\mathrm{rg}} = T_{\mathrm{gr}} \\
&\quad \cup \{\mathrm{Ext}_{m,n} : m, n \ge 0\}
\end{aligned}
$$
로 둔다.

다음이 성립한다. 아래에서 $\mathfrak{M}$은 정의역이 $D$인 $T_{\mathrm{gr}}$의 모형이다.

1. (문장의 뜻) $\mathrm{Ext}_{m,n}$은 $L_{\mathrm{gr}}$-문장이다. $\mathfrak{M} \models \mathrm{Ext}_{m,n}$인 것은 정확히 $|U| = m$, $|W| = n$이고 서로소인 모든 유한집합 $U, W \subseteq D$에 대하여 $(U, W)$에 맞는 꼭짓점이 있을 때이다. 따라서 다음이 성립한다.
   - (i) $\mathrm{Ext}_{0,0}$은 모든 $\mathfrak{M}$에서 참이다.
   - (ii) $D$가 유한집합이고 $|D| < m + n$이면 $\mathfrak{M} \models \mathrm{Ext}_{m,n}$이다.
   - (iii) $D$가 유한집합이고 $|D| = m + n$이면 $\mathfrak{M} \not\models \mathrm{Ext}_{m,n}$이다.
2. (더 작은 크기) $0 \le m' \le m$, $0 \le n' \le n$이고 $\mathfrak{M} \models A_{\ge m+n}$이라 하자($m + n = 0$이면 이 조건은 없는 것으로 본다). $\mathfrak{M} \models \mathrm{Ext}_{m,n}$이면 $\mathfrak{M} \models \mathrm{Ext}_{m',n'}$이다.
3. (모형은 무한하다) $\mathfrak{M} \models T_{\mathrm{rg}}$라 하자. $U, W \subseteq D$가 서로소인 유한집합이면 $(U, W)$에 맞는 꼭짓점 전체의 집합은 무한집합이다. 특히 $D$는 무한집합이다.
4. (크기가 같은 것만으로 충분하다)
   - (i) $k$가 자연수이고 $|D| = 2k$이거나 $|D| = 2k + 1$이면 $\mathfrak{M} \not\models \mathrm{Ext}_{k,k}$이다.
   - (ii) $T_{\mathrm{rg}}$와 $T_{\mathrm{gr}} \cup \{A_{\ge 2}\} \cup \{\mathrm{Ext}_{k,k} : k \in \mathbb{N}\}$은 같은 모형을 갖는다.
5. (인접과 비인접 바꾸기) 정의역이 $D$이고 $\tilde{R}$의 해석이
   $$
   \begin{aligned}
   \{\langle u, v \rangle :\ &u, v \in D,\ u \ne v, \\
   &\langle u, v \rangle \notin \tilde{R}^{\mathfrak{M}}\}
   \end{aligned}
   $$
   인 $L_{\mathrm{gr}}$-구조를 $\overline{\mathfrak{M}}$으로 쓴다. $\overline{\mathfrak{M}}$은 $T_{\mathrm{gr}}$의 모형이고 $\overline{\overline{\mathfrak{M}}} = \mathfrak{M}$이다. $\mathfrak{M}$이 그래프 $G$를 구조로 본 것이면 $\overline{\mathfrak{M}}$은 [[graph-homogeneous-set|여그래프]] $\overline{G}$를 구조로 본 것이다. $\mathfrak{M} \models \mathrm{Ext}_{m,n}$인 것은 정확히 $\overline{\mathfrak{M}} \models \mathrm{Ext}_{n,m}$일 때이고, $\mathfrak{M} \models T_{\mathrm{rg}}$인 것은 정확히 $\overline{\mathfrak{M}} \models T_{\mathrm{rg}}$일 때이다.
:::

:::english
Throughout, $m$ and $n$ are integers with $m, n \ge 0$, and graphs are regarded as $L_{\mathrm{gr}}$-structures, $L_{\mathrm{gr}} = \{\tilde{R}\}$; $T_{\mathrm{gr}}$ is the theory of graphs.

**Correctly joined vertices.** Let $\mathfrak{M}$ be a model of $T_{\mathrm{gr}}$ with domain $D$, and let $U, W \subseteq D$ be disjoint. A vertex $z \in D - (U \cup W)$ is **correctly joined** to $(U, W)$ in $\mathfrak{M}$ if it is adjacent to every element of $U$ and to no element of $W$. Here $U$ or $W$ may be empty.

**Extension axioms.** Let $k = m + n$. Let $B_i$ be $x_i \mathrel{\tilde{R}} x_{k+1}$ for $1 \le i \le m$, and $(\neg\, x_i \mathrel{\tilde{R}} x_{k+1} \land \neg\, x_i \doteq x_{k+1})$ for $m < i \le k$, and put
$$
\begin{aligned}
&\mathrm{Ext}_{m,n} = \forall x_1 \cdots \forall x_k \\
&\quad \Bigl(\mathrm{Dis}_k \to \exists x_{k+1} \textstyle\bigwedge_{i=1}^{k} B_i\Bigr).
\end{aligned}
$$
For $k = 0$ we read $\mathrm{Dis}_0$ as $\top$, so that $\mathrm{Ext}_{0,0} = (\top \to \exists x_1 \top)$. The sentences $\mathrm{Ext}_{m,n}$ are called the **extension axioms**, and $T_{\mathrm{rg}} = T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : m, n \ge 0\}$.

The following hold for every model $\mathfrak{M}$ of $T_{\mathrm{gr}}$ with domain $D$.

1. (Meaning) $\mathrm{Ext}_{m,n}$ is an $L_{\mathrm{gr}}$-sentence, and $\mathfrak{M} \models \mathrm{Ext}_{m,n}$ if and only if for all disjoint finite sets $U, W \subseteq D$ with $|U| = m$ and $|W| = n$ there is a vertex correctly joined to $(U, W)$. Hence:
   - (i) $\mathrm{Ext}_{0,0}$ is true in every $\mathfrak{M}$.
   - (ii) If $D$ is finite and $|D| < m + n$, then $\mathfrak{M} \models \mathrm{Ext}_{m,n}$.
   - (iii) If $D$ is finite and $|D| = m + n$, then $\mathfrak{M} \not\models \mathrm{Ext}_{m,n}$.
2. (Smaller sizes) Let $0 \le m' \le m$, $0 \le n' \le n$ and $\mathfrak{M} \models A_{\ge m+n}$ (no condition if $m + n = 0$). If $\mathfrak{M} \models \mathrm{Ext}_{m,n}$, then $\mathfrak{M} \models \mathrm{Ext}_{m',n'}$.
3. (Models are infinite) Let $\mathfrak{M} \models T_{\mathrm{rg}}$. If $U, W \subseteq D$ are disjoint finite sets, then the set of vertices correctly joined to $(U, W)$ is infinite. In particular $D$ is infinite.
4. (Equal sizes suffice)
   - (i) If $k$ is a natural number and $|D| = 2k$ or $|D| = 2k + 1$, then $\mathfrak{M} \not\models \mathrm{Ext}_{k,k}$.
   - (ii) $T_{\mathrm{rg}}$ and $T_{\mathrm{gr}} \cup \{A_{\ge 2}\} \cup \{\mathrm{Ext}_{k,k} : k \in \mathbb{N}\}$ have the same models.
5. (Exchanging adjacency and non-adjacency) Let $\overline{\mathfrak{M}}$ be the $L_{\mathrm{gr}}$-structure with domain $D$ in which $\tilde{R}$ is interpreted as $\{\langle u, v \rangle : u, v \in D,\ u \ne v,\ \langle u, v \rangle \notin \tilde{R}^{\mathfrak{M}}\}$. Then $\overline{\mathfrak{M}}$ is a model of $T_{\mathrm{gr}}$ and $\overline{\overline{\mathfrak{M}}} = \mathfrak{M}$. If $\mathfrak{M}$ is a graph $G$ regarded as a structure, then $\overline{\mathfrak{M}}$ is the complement $\overline{G}$ regarded as a structure. We have $\mathfrak{M} \models \mathrm{Ext}_{m,n}$ if and only if $\overline{\mathfrak{M}} \models \mathrm{Ext}_{n,m}$, and $\mathfrak{M} \models T_{\mathrm{rg}}$ if and only if $\overline{\mathfrak{M}} \models T_{\mathrm{rg}}$.
:::

## 직관

확장 공리는 주문을 받는 문장입니다. "이 사람들은 모두 알고 저 사람들은 한 명도 모르는 사람을 찾아 달라"는 주문을 받으면, 두 무리가 유한하고 겹치지 않는 한 언제나 그런 사람이 있다고 약속합니다. 문장 하나는 두 무리의 크기를 정해 둔 약속이고, 크기의 쌍마다 문장이 하나씩 있습니다.

모형이 무한한 까닭은 찾은 사람을 다음 주문에 넣을 수 있기 때문입니다. 지금까지 찾은 사람을 모두 "몰라야 하는 사람" 쪽에 넣고 같은 주문을 다시 하면 새 사람이 나옵니다. 맞는 꼭짓점이 유한 개뿐이라면 이 약속이 지켜질 수 없습니다.

유한한 그래프에서는 조심할 것이 있습니다. 꼭짓점이 모자라 주문을 낼 수조차 없으면 문장은 저절로 참입니다. 그래서 (2)에는 꼭짓점이 $m + n$개 이상이라는 가정이 붙습니다.

## 성질의 증명

:::proof
**(1)** $B_i$와 $\mathrm{Dis}_k$($k \ge 1$)에 나오는 변수는 [[sentences-about-size|크기를 말하는 문장]]의 (1)에 의해 $x_1, \dots, x_{k+1}$ 가운데 있고 $\mathrm{Dis}_k$에는 $x_{k+1}$이 나오지 않는다. 그래서 [[formula-with-parameters|원소를 넣은 논리식]]의 (8)과 (2)에 의해 $\mathrm{Dis}_k \to \exists x_{k+1} \bigwedge_{i=1}^{k} B_i$는 $k$-논리식이고, 그 (4)의 (ii)에 의해 $\mathrm{Ext}_{m,n}$은 문장이다($k = 0$이면 $0$-논리식이 문장이다).

같은 (4), (2), (8)과 크기를 말하는 문장의 (2)에 의해, $\mathfrak{M} \models \mathrm{Ext}_{m,n}$인 것은 정확히 $D$의 서로 다른 원소로 된 길이 $k$인 모든 열 $a_1, \dots, a_k$에 대하여 다음을 만족하는 $b \in D$가 있을 때이다: $i \le m$이면 $\langle a_i, b \rangle \in \tilde{R}^{\mathfrak{M}}$이고, $m < i \le k$이면 $\langle a_i, b \rangle \notin \tilde{R}^{\mathfrak{M}}$이며 $a_i \ne b$이다. $U = \{a_1, \dots, a_m\}$, $W = \{a_{m+1}, \dots, a_k\}$로 두면 이 둘은 서로소이고 $|U| = m$, $|W| = n$이다. $\mathfrak{M}$이 $T_{\mathrm{gr}}$의 모형이므로 $\langle a_i, b \rangle \in \tilde{R}^{\mathfrak{M}}$이면 $a_i \ne b$이다. 따라서 $b$에 대한 조건은 $b$가 $(U, W)$에 맞는 꼭짓점이라는 것이다. 거꾸로 서로소이고 $|U| = m$, $|W| = n$인 $U, W \subseteq D$는 원소를 차례로 늘어놓으면 이런 열에서 온다.

(i) $U = W = \emptyset$이면 $D$의 모든 원소가 $(U, W)$에 맞고, $D$는 공집합이 아니다. (ii) 서로소이고 $|U| = m$, $|W| = n$이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|U \cup W| = m + n$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그런 $U, W \subseteq D$는 없다. (iii) $|D| = m + n$이면 $D$의 원소를 늘어놓아 앞의 $m$개를 $U$, 나머지를 $W$로 두었을 때 $D - (U \cup W) = \emptyset$이므로 맞는 꼭짓점이 없다.

**(2)** $m + n = 0$이면 $m' = n' = 0$이고 (1)의 (i)이다. $m + n \ge 1$이라 하고, 서로소인 $U', W' \subseteq D$가 $|U'| = m'$, $|W'| = n'$이라 하자. 크기를 말하는 문장의 (4)에 의해 $|S| = m + n$인 $S \subseteq D$가 있다. $S \cap (U' \cup W')$은 $U' \cup W'$의 부분집합이어서 원소가 $m' + n'$개 이하이므로, 서로소인 합집합의 원소의 개수의 (2)에 의해 $S - (U' \cup W')$은 원소를 $(m - m') + (n - n')$개 이상 갖는다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 그 가운데 원소가 $m - m'$개인 부분집합 $U''$을, 남은 것 가운데 원소가 $n - n'$개인 부분집합 $W''$을 잡을 수 있다. $U = U' \cup U''$, $W = W' \cup W''$은 서로소이고 $|U| = m$, $|W| = n$이다. (1)에 의해 $(U, W)$에 맞는 꼭짓점이 있고, $U' \subseteq U$, $W' \subseteq W$이므로 그것은 $(U', W')$에도 맞는다. (1)에 의해 $\mathfrak{M} \models \mathrm{Ext}_{m',n'}$이다.

**(3)** $(U, W)$에 맞는 꼭짓점 전체의 집합을 $Z$라 하고 $Z$가 유한집합이라 하자. $Z \cap U = \emptyset$이므로 $U$와 $W \cup Z$는 서로소인 유한집합이다. $m = |U|$, $n = |W \cup Z|$로 두면 $\mathfrak{M} \models \mathrm{Ext}_{m,n}$이므로 (1)에 의해 $(U, W \cup Z)$에 맞는 꼭짓점 $z$가 있다. $z$는 $(U, W)$에도 맞으므로 $z \in Z$인데, 맞는 꼭짓점의 정의에 의해 $z \notin W \cup Z$이다. 이것은 모순이다. $U = W = \emptyset$이면 $Z = D$이므로 $D$는 무한집합이다.

**(4)** (i) $|D| = 2k$이면 (1)의 (iii)이다. $|D| = 2k + 1$이고 $\mathfrak{M} \models \mathrm{Ext}_{k,k}$라 하자. $D$의 원소를 $u_1, \dots, u_k, w_1, \dots, w_k, z$로 늘어놓고 $U = \{u_1, \dots, u_k\}$, $W = \{w_1, \dots, w_k\}$로 두면, $D - (U \cup W) = \{z\}$이므로 $z$는 $(U, W)$에도 $(W, U)$에도 맞는다. $k \ge 1$이므로 $z$는 $u_1$과 인접하고 또 인접하지 않는다. 이것은 모순이다.

(ii) $T_{\mathrm{rg}}$의 모형은 (3)에 의해 무한하므로 크기를 말하는 문장의 (8)에 의해 오른쪽 이론의 모형이다. 거꾸로 $\mathfrak{M}$이 오른쪽 이론의 모형이라 하자. $D$가 유한집합이면 $A_{\ge 2}$에 의해 $|D| \ge 2$이고, $|D|$는 어떤 자연수 $k$에서 $2k$이거나 $2k + 1$이다. 이때 (i)에 의해 $\mathrm{Ext}_{k,k}$가 거짓이어야 하므로 모순이다. 그래서 $D$는 무한집합이다. $m, n \ge 0$이 주어지면 $m \le k$, $n \le k$인 자연수 $k$를 잡는다. $\mathfrak{M} \models A_{\ge 2k}$이고 $\mathfrak{M} \models \mathrm{Ext}_{k,k}$이므로 (2)에 의해 $\mathfrak{M} \models \mathrm{Ext}_{m,n}$이다.

**(5)** $\overline{\mathfrak{M}}$에서 어느 원소도 자신과 인접하지 않고, $\tilde{R}^{\mathfrak{M}}$이 대칭이므로 $\overline{\mathfrak{M}}$의 인접도 대칭이다. 그래서 $\overline{\mathfrak{M}} \models T_{\mathrm{gr}}$이다. 서로 다른 두 원소는 $\overline{\mathfrak{M}}$에서 정확히 $\mathfrak{M}$에서 인접하지 않을 때 인접하므로, 두 번 바꾸면 처음으로 돌아오고, $\mathfrak{M}$이 그래프 $G$를 구조로 본 것이면 $\overline{\mathfrak{M}}$의 인접은 여그래프 $\overline{G}$의 인접이다. $z \in D - (U \cup W)$이면 $z$는 $U \cup W$의 모든 원소와 다르므로, $z$가 $\mathfrak{M}$에서 $(U, W)$에 맞는 것은 정확히 $\overline{\mathfrak{M}}$에서 $(W, U)$에 맞을 때이다. (1)에 의해 $\mathfrak{M} \models \mathrm{Ext}_{m,n}$인 것은 정확히 $\overline{\mathfrak{M}} \models \mathrm{Ext}_{n,m}$일 때이고, 모든 $m$, $n$에서 보면 마지막 문장이 된다.
:::

## 예시와 반례

:::example[꼭짓점이 다섯인 사이클]
꼭짓점이 $1, 2, 3, 4, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프에서 $\mathrm{Ext}_{1,1}$은 참입니다. 꼭짓점마다 이웃이 두 개이고, 서로 다른 $u$, $w$를 어떻게 잡아도 $u$의 두 이웃 가운데 하나는 $w$가 아니면서 $w$와 인접하지 않습니다. 예컨대 $u = 1$, $w = 2$이면 $5$가, $u = 1$, $w = 3$이면 역시 $5$가 맞습니다. $\mathrm{Ext}_{1,0}$과 $\mathrm{Ext}_{0,1}$도 참입니다. 그러나 이웃한 두 꼭짓점 $1$, $2$와 모두 인접한 꼭짓점이 없으므로 $\mathrm{Ext}_{2,0}$은 거짓입니다.
:::

:::example[완전그래프]
$\{1, 2, 3, 4\}$ 위의 완전그래프에서는 $\mathrm{Ext}_{1,0}$, $\mathrm{Ext}_{2,0}$, $\mathrm{Ext}_{3,0}$이 참이고 $\mathrm{Ext}_{0,1}$이 거짓입니다. 인접과 비인접을 바꾸면 변이 없는 그래프가 되고, 거기서는 $\mathrm{Ext}_{0,1}$, $\mathrm{Ext}_{0,2}$, $\mathrm{Ext}_{0,3}$이 참이고 $\mathrm{Ext}_{1,0}$이 거짓입니다.
:::

:::counterexample[꼭짓점이 하나인 그래프]
꼭짓점이 하나인 그래프에서는 서로 다른 두 꼭짓점을 잡을 수 없으므로 $\mathrm{Ext}_{1,1}$이 참입니다. 그러나 그 하나뿐인 꼭짓점과 인접한 꼭짓점은 없으므로 $\mathrm{Ext}_{1,0}$은 거짓입니다. (2)에서 꼭짓점이 $m + n$개 이상이라는 가정을 빼면 이런 일이 생깁니다. 같은 까닭으로 모든 자연수 $k$에서 $\mathrm{Ext}_{k,k}$가 참이므로, (4)의 (ii)에서 $A_{\ge 2}$를 뺄 수 없습니다.
:::

:::counterexample[정의역이 무한한데 확장 공리가 거짓인 구조]
정의역이 $\mathbb{N}$이고 인접하는 두 원소가 하나도 없는 $L_{\mathrm{gr}}$-구조는 $T_{\mathrm{gr}}$의 모형이고 정의역이 무한집합입니다. $\mathrm{Ext}_{0,n}$은 모두 참이지만 $\mathrm{Ext}_{1,0}$이 거짓이므로 $T_{\mathrm{rg}}$의 모형은 아닙니다.
:::

## 확인 질문

:::check[논리식 $B_i$에서 $i > m$일 때만 $\neg\, x_i \doteq x_{k+1}$을 적은 까닭은 무엇인가?]
$i \le m$이면 $x_i \mathrel{\tilde{R}} x_{k+1}$이 두 원소가 다르다는 것을 이미 말해 줍니다. $T_{\mathrm{gr}}$의 모형에서는 어느 원소도 자신과 인접하지 않기 때문입니다. $i > m$이면 사정이 다릅니다. 원소 $w$는 $w$ 자신과 인접하지 않으므로, 다르다는 말을 빼면 $w$ 자신이 조건을 만족시켜 $\mathrm{Ext}_{0,1}$이 꼭짓점이 하나인 그래프에서도 참이 됩니다.
:::

:::check[$T_{\mathrm{rg}}$의 모형에서 어떤 두 꼭짓점과도 동시에 인접한 꼭짓점이 있는가? 몇 개 있는가?]
서로 다른 두 꼭짓점 $u$, $v$에서 $U = \{u, v\}$, $W = \emptyset$으로 두면 (3)에 의해 무한히 많습니다. 따라서 $T_{\mathrm{rg}}$의 모형에서는 어느 두 꼭짓점도 길이가 $2$ 이하인 걸음으로 이어집니다.
:::

:::check[$\mathrm{Ext}_{2,2}$가 참인 그래프의 꼭짓점의 개수로 $5$가 가능한가? $3$은?]
$5$는 (4)의 (i)에서 $k = 2$인 경우이므로 가능하지 않습니다. $3$이면 (1)의 (ii)에 의해 꼭짓점이 $3$개인 모든 그래프에서 $\mathrm{Ext}_{2,2}$가 참입니다. 이때는 $U$와 $W$로 잡을 집합이 없습니다.
:::
