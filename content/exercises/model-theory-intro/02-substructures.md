---
written_by: Claude
status: reviewed
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Embeddings and isomorphisms 절, 연습문제, elementarity.tex:743–752; Downward Löwenheim-Skolem 절, 연습문제 ex_LS, elementarity.tex:1195–1200"
added: 2026-12-24
---

:::exercise[제곱을 8로 나눈 나머지]
$1$자리 함수 기호 $f$ 하나로 된 언어 $L = \{f\}$에서, 정의역이 $D = \{0, 1, \dots, 7\}$이고 $f$의 해석이 "$a^2$을 $8$로 나눈 나머지"인 $L$-구조를 $\mathfrak{M}$이라 하자.

1. $\mathfrak{M}$의 부분구조는 모두 몇 개인가?
2. $\mathfrak{M}[\{0, 2, 4\}]$에서 $\mathfrak{M}$으로의 매장을 모두 구하라.
3. $S$가 생성하는 부분구조가 $\mathfrak{M}$인 $S \subseteq D$ 가운데 원소가 가장 적은 것을 구하라.
4. $\mathfrak{M}$의 초등 부분구조를 모두 구하라.
:::

:::solution
$f$의 해석을 $g$로 쓰면 $g$의 값은 다음과 같다.

| $a$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $g(a)$ | 0 | 1 | 4 | 1 | 0 | 1 | 4 | 1 |

**(1)** [[substructure|부분구조와 매장]]의 (1)에 의해 부분구조는 공집합이 아닌 닫힌 부분집합마다 정확히 하나 있다. $g$는 짝수를 짝수로, 홀수를 홀수로 보내므로 $B$가 닫혀 있는 것은 정확히 $B$의 짝수 부분과 홀수 부분이 각각 닫혀 있을 때이다. $2$나 $6$이 들면 $4$가, $4$가 들면 $0$이 들어야 한다. 그래서 짝수로 된 닫힌 집합은 $\emptyset$, $\{0\}$, $\{0, 4\}$와, $\{0, 4\}$에 $\{2, 6\}$의 공집합이 아닌 부분집합을 더한 $3$개로 모두 $6$개이다. $3$, $5$, $7$ 가운데 하나라도 들면 $1$이 들어야 하므로 홀수로 된 닫힌 집합은 $\emptyset$과, $\{1\}$에 $\{3, 5, 7\}$의 부분집합을 더한 $8$개로 모두 $9$개이다. 공집합을 빼면 $6 \cdot 9 - 1 = 53$개이다.

**(2)** 관계 기호가 없으므로 매장은 $h(g(a)) = g(h(a))$인 단사 $h : \{0, 2, 4\} \to D$이다. $g(h(0)) = h(0)$이므로 $h(0)$은 $0$이나 $1$이다. $h(4) = h(g(2)) = g(h(2))$이므로 $h(4)$는 $g$의 값, 곧 $0$, $1$, $4$ 가운데 하나이고, $g(h(4)) = h(0)$이며 $h(4) \ne h(0)$이다. $h(0) = 1$이면 $g$의 값 가운데 $1$이 아니면서 $g$로 $1$에 가는 것이 없다. 그래서 $h(0) = 0$, $h(4) = 4$이고, $g(h(2)) = 4$에서 $h(2)$는 $2$나 $6$이다. 둘 다 조건을 만족하므로 매장은 $2$개이다.

**(3)** $2$, $3$, $5$, $6$, $7$은 $g$의 값이 아니다. $a$가 $g$의 값이 아니면 $D - \{a\}$는 닫혀 있으므로, $D$를 생성하는 $S$는 $a$를 원소로 가져야 한다. 그래서 $\{2, 3, 5, 6, 7\} \subseteq S$이다. 거꾸로 이 집합을 포함하는 닫힌 집합에는 $g(2) = 4$, $g(4) = 0$, $g(3) = 1$이 들므로 $\{2, 3, 5, 6, 7\}$은 $\mathfrak{M}$을 생성한다. 답은 이것 하나이다.

**(4)** $D$가 유한집합이므로 [[elementary-substructure|초등 부분구조와 초등 매장]]의 (5)에 의해 $\mathfrak{M}$ 하나뿐이다.
:::

:::exercise[존재 양화사 뒤에 전칭 양화사만 오는 문장]
$L$이 함수 기호가 없는(상수 기호도 없는) 언어이고, $n, m \ge 0$이 정수이며, $B$가 양화사 없는 $(n + m)$-논리식이라 하자.
$$
C = \exists x_1 \cdots \exists x_n (\forall x_{n+1} \cdots \forall x_{n+m} B)
$$

1. $C$가 모형을 가지면, 정의역의 원소가 $\max\{1, n\}$개 이하인 모형을 가짐을 보여라.
2. $n \ge 1$이면 (1)의 수를 더 작은 수로 바꿀 수 없음을, $n$마다 문장을 하나 들어 보여라.
3. 양화사의 차례를 바꾸면 이런 한계가 없음을 보여라. 곧 양화사 없는 $4$-논리식 $B$로서, $L_<$-문장 $\forall x_1 \forall x_2 \forall x_3 \exists x_4 B$가 모형을 갖지만 그 모형의 정의역이 모두 무한집합인 것을 찾아라.
:::

:::solution
**(1)** $\mathfrak{M}$이 $C$의 모형이고 정의역이 $D$라 하자. [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (4)의 (i)에 의해, $D$의 원소의 길이 $n$인 열 $\vec{a} = \langle a_1, \dots, a_n \rangle$으로서 $\mathfrak{M} \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]$인 것이 있다. $n \ge 1$이면 $S = \{a_1, \dots, a_n\}$으로, $n = 0$이면 $D$의 원소 하나로 된 집합을 $S$로 둔다. $S$는 공집합이 아니고 $L$에 항 기호가 없으므로 [[substructure|부분구조와 매장]]의 (1)의 (iii)에 의해 부분구조 $\mathfrak{M}[S]$가 있다. $S$에서 $D$로의 포함 함수는 매장이므로 양화사 없는 논리식과 매장의 (4)의 (iii)에 의해
$$
\mathfrak{M}[S] \models (\forall x_{n+1} \cdots \forall x_{n+m} B)[\vec{a}]
$$
이고, 따라서 $\mathfrak{M}[S] \models C$이다. $S$의 원소는 $\max\{1, n\}$개 이하이다.

**(2)** $m = 0$이고 $B = \mathrm{Dis}_n$이면 $C$는 [[sentences-about-size|크기를 말하는 문장]]의 $A_{\ge n}$이다. 모형은 있고, 모형의 정의역은 모두 원소가 $n$개 이상이다.

**(3)** 비반사적이고 추이적이며 모든 원소보다 큰 원소가 있다는 것을 한꺼번에 적은
$$
\begin{aligned}
B = \Bigl(\bigl(&\neg\, x_1 \mathrel{\dot{<}} x_1 \land ((x_1 \mathrel{\dot{<}} x_2 \\
&\land\ x_2 \mathrel{\dot{<}} x_3) \to x_1 \mathrel{\dot{<}} x_3)\bigr) \\
&\land\ x_1 \mathrel{\dot{<}} x_4\Bigr)
\end{aligned}
$$
로 둔다. $(\mathbb{N}, \le)$를 $L_<$-구조로 본 것은 모형이다. $x_4$로 $x_1$보다 큰 자연수를 잡으면 된다.

$\mathfrak{M}$이 정의역이 $D$인 모형이고 $D$가 원소를 $N$개 갖는다고 하자. $\dot{<}$의 해석을 $\prec$로 쓰면 모든 $a \in D$에 $a \prec b$인 $b \in D$가 있으므로, 길이에 대한 귀납으로 $a_1 \prec a_2 \prec \cdots \prec a_{N+1}$인 $D$의 원소의 열이 있다. 원소가 $N$개이므로 $a_i = a_j$인 $i < j$가 있고, 추이성에서 $a_i \prec a_j = a_i$이다. 비반사성과 모순이다. 그래서 모형의 정의역은 모두 무한집합이다.
:::

:::exercise[자신밖에 초등 부분구조가 없는 두 순서]
전순서집합 $(\mathbb{N}, \le)$와 $(\mathbb{Z}, \le)$를 $L_<$-구조로 본 것을 $\mathfrak{A}$, $\mathfrak{Z}$라 하자.

1. $\mathfrak{A}$의 초등 부분구조는 $\mathfrak{A}$뿐임을 보여라.
2. $\mathfrak{Z}$의 초등 부분구조는 $\mathfrak{Z}$뿐임을 보여라.
3. $\mathfrak{A}^+$가 $\mathfrak{A}$를 초등 부분구조로 갖고 정의역이 $\mathbb{N}$과 다른 $L_<$-구조이면 $\mathfrak{A}^+$는 $\mathfrak{A}$와 동형이 아님을 보여라. 정의역이 가산인 그런 $\mathfrak{A}^+$가 있는가?
:::

:::solution
"$x_2$는 $x_1$의 바로 다음 원소이다"를 말하는 $2$-논리식을
$$
\begin{aligned}
E = \bigl(&x_1 \mathrel{\dot{<}} x_2 \land \neg\, \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \\
&\land\ x_3 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
$$
라 하고, "$x_2$는 $x_1$의 바로 앞 원소이다"를 말하는 $2$-논리식을 $E'$이라 하자. $\sigma(1) = 2$, $\sigma(2) = 1$인 $\sigma : \{1, 2\} \to \{1, 2\}$에 대한 $E_\sigma$를 $E'$으로 잡으면 된다([[formula-with-parameters|원소를 넣은 논리식]]의 (6)의 (ii)).

**(1)** $B$가 초등 부분구조의 정의역이라 하자. $1$-논리식 $\forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$을 $\mathfrak{A}$에서 만족시키는 원소는 $1$뿐이다. [[tarski-vaught-test|타르스키–보트 판정]]의 (1)을 $n = 0$으로 쓰면 만족시키는 원소가 $B$에 있어야 하므로 $1 \in B$이다. $k \in B$이면 $\mathfrak{A} \models E[k, b]$인 $b$는 $k + 1$뿐이므로 같은 판정을 $n = 1$로 써서 $k + 1 \in B$이다. 귀납법으로 $B = \mathbb{N}$이고, 정의역이 $\mathbb{N}$인 부분구조는 $\mathfrak{A}$ 하나이다.

**(2)** $B$가 초등 부분구조의 정의역이면 공집합이 아니므로 $k \in B$를 잡는다. $\mathfrak{Z} \models E[k, b]$인 $b$는 $k + 1$뿐이고 $\mathfrak{Z} \models E'[k, b]$인 $b$는 $k - 1$뿐이므로, (1)과 같이 $k + 1, k - 1 \in B$이다. 이것을 거듭하면 $B = \mathbb{Z}$이다.

**(3)** $H$가 $\mathfrak{A}^+$에서 $\mathfrak{A}$로의 동형사상이라 하자. [[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)와 (3)에 의해 $H$는 초등 매장이고, $\mathbb{N}$에서 $\mathfrak{A}^+$의 정의역으로의 포함 함수에 $H$를 합성한 것은 $\mathfrak{A}$에서 $\mathfrak{A}$로의 초등 매장이다. 초등 부분구조와 초등 매장의 (2)의 (iii)에 의해 그 상 $H(\mathbb{N})$은 $\mathfrak{A}$의 초등 부분구조의 정의역이므로 (1)에서 $H(\mathbb{N}) = \mathbb{N}$이다. $H$는 단사인데 $\mathfrak{A}^+$의 정의역에는 $\mathbb{N}$ 밖의 원소가 있고 그 상도 $\mathbb{N} = H(\mathbb{N})$에 들므로 모순이다.

$\mathbb{N}$은 가산 무한이므로 초등 부분구조와 초등 매장의 (7)의 (ii)에 의해 정의역이 가산인 $\mathfrak{A}^+$가 있다.
:::

:::exercise[무한한 동치류가 무한히 많은 구조]
$2$자리 관계 기호 $E$ 하나로 된 언어 $L = \{E\}$에서, 정의역이 $D = \mathbb{N} \times \mathbb{N}$이고 $E$의 해석이 첫째 성분이 같은 두 원소의 열 전체인 $L$-구조를 $\mathfrak{M}$이라 하자. 자연수 $i$에서 $D_i = \{(i, j) : j \in \mathbb{N}\}$으로 쓴다.

1. $B \subseteq D$가 $\mathfrak{M}$의 초등 부분구조의 정의역이면, $B \cap D_i \ne \emptyset$인 $i$가 무한히 많고 그런 $i$에서는 $B \cap D_i$가 무한집합임을 보여라.
2. (1)의 역을 보여라.
3. $B$, $B'$이 초등 부분구조의 정의역이고 $B \cap B' \ne \emptyset$이지만 $\mathfrak{M}[B \cap B']$은 초등 부분구조가 아닌 예를 들어라.
:::

:::solution
**(1)** [[tarski-vaught-test|타르스키–보트 판정]]의 (1)을 쓴다. $B$는 공집합이 아니다. $B \cap D_i \ne \emptyset$인 $i$가 유한 개라 하고, 그런 $i$마다 원소를 하나씩 모아 $B$의 원소의 열 $\langle a_1, \dots, a_n \rangle$을 만들자. "$x_{n+1}$은 $x_1, \dots, x_n$ 가운데 어느 것과도 $E$로 맺어지지 않는다"를 말하는 논리식 $\bigwedge_{i=1}^{n} \neg E x_i x_{n+1}$은 $D$에서 만족시킬 수 있으므로 $B$의 원소로도 만족시킬 수 있다. 그 원소는 $a_1, \dots, a_n$이 드는 $D_i$들 밖에 있으므로 모순이다.

$a \in B \cap D_i$이고 $B \cap D_i$가 유한집합 $\{a_1, \dots, a_n\}$이라 하자($n \ge 1$). 논리식
$$
\textstyle\bigl(E x_1 x_{n+1} \land \bigwedge_{i=1}^{n} \neg\, x_i \doteq x_{n+1}\bigr)
$$
은 $D_i$가 무한집합이므로 $\mathfrak{M}$에서 $\langle a_1, \dots, a_n \rangle$에 어떤 $d \in D$를 붙여 만족시킬 수 있다. 판정에 의해 $B$의 원소로도 만족시킬 수 있는데, 그 원소는 $B \cap D_i$에 들면서 $a_1, \dots, a_n$과 다르므로 모순이다.

**(2)** 타르스키–보트 판정의 (2)의 가정을 확인한다. $F \subseteq B$가 유한집합이고 $d \in D_i$라 하자. $d \in B$이면 항등함수를 쓴다. $d \notin B$라 하자.

$B \cap D_i \ne \emptyset$이면 이 집합은 무한집합이므로 $F$에 들지 않는 $b \in B \cap D_i$가 있다. $d$와 $b$를 맞바꾸고 나머지를 그대로 두는 함수는 $E$를 지키는 전단사이므로 자기동형사상이고, $d \notin F$이므로 $F$의 원소를 모두 고정하며 $d$를 $B$로 보낸다.

$B \cap D_i = \emptyset$이면 $F$는 $D_i$와 만나지 않는다. $B$와 만나는 $D_j$는 무한히 많고 $F$와 만나는 것은 유한 개이므로, $B \cap D_j \ne \emptyset$이고 $F \cap D_j = \emptyset$인 $j$가 있다. $b \in B \cap D_j$를 잡는다. $D_i$에서 $D_j$로의 전단사 $g$로서 $g(d) = b$인 것이 있다. $D_i$에서는 $g$, $D_j$에서는 $g^{-1}$, 나머지에서는 항등함수인 함수는 자기동형사상이고, $F$를 고정하며 $d$를 $b$로 보낸다.

따라서 $B$는 초등 부분구조의 정의역이다.

**(3)** $B$를 $j$가 짝수인 $(i, j)$ 전체, $B'$을 $j$가 홀수인 $(i, j)$ 전체에 $(1, 2)$를 더한 것으로 둔다. 둘 다 모든 $D_i$와 무한집합에서 만나므로 (2)에 의해 초등 부분구조의 정의역이다. $B \cap B' = \{(1, 2)\}$는 정의역이 원소 하나인 부분구조를 주지만 (1)에 의해 초등 부분구조가 아니다.
:::

:::exercise[합집합에서 사라지는 중심]
자연수 $k$마다 $V_k = \{1, 2, \dots, 2k - 1\}$이라 하고, 서로 다른 두 수 $u, v \in V_k$를 $\{u, v\} = \{2j - 1, 2j\}$인 자연수 $j$가 없을 때 인접하게 한 그래프를 $L_{\mathrm{gr}}$-구조로 본 것을 $\mathfrak{M}_k$라 하자. $L_{\mathrm{gr}}$-문장
$$
H = \exists x_1 \forall x_2 (\neg\, x_1 \doteq x_2 \to x_1 \mathrel{\tilde{R}} x_2)
$$
은 다른 모든 꼭짓점과 인접한 꼭짓점이 있다는 뜻이다.

1. $(\mathfrak{M}_k)$가 부분구조의 사슬이고 모든 $\mathfrak{M}_k$에서 $H$가 참이지만 합집합 $\mathfrak{M}_\infty$에서는 거짓임을 보여라.
2. $L_{\mathrm{gr}}$-이론 $T$의 모든 원소가 $\forall x_1 \cdots \forall x_n (\exists x_{n+1} \cdots \exists x_{n+m} B)$ 꼴($n, m \ge 0$, $B$는 양화사 없는 $(n+m)$-논리식)이면, "$T_{\mathrm{gr}}$의 모든 모형 $\mathfrak{M}$에서 $\mathfrak{M} \models T$인 것은 정확히 $\mathfrak{M} \models H$일 때"가 성립하지 않음을 보여라.
3. "$x_1$과 $x_2$ 모두와 인접한 꼭짓점이 있다"를 모든 $x_1$, $x_2$에 대해 말하는 문장이 참인 $\mathfrak{M}_k$를 모두 구하고, $\mathfrak{M}_\infty$에서 참인지 판정하라.
:::

:::solution
**(1)** 두 수가 인접하는지는 $k$와 관계없이 정해지므로 $\mathfrak{M}_k$는 $\mathfrak{M}_{k+1}$의 유도 부분그래프이고, [[substructure|부분구조와 매장]]의 (6)의 (ii)에 의해 부분구조이다. $2k - 1$과 인접하지 않는 다른 수는 $2k$뿐이고 $2k \notin V_k$이므로, $2k - 1$은 $\mathfrak{M}_k$에서 다른 모든 꼭짓점과 인접한다. 그래서 $\mathfrak{M}_k \models H$이다($k = 1$이면 꼭짓점이 하나이고 $H$는 참이다). $\mathfrak{M}_\infty$의 정의역은 $\mathbb{N}$이고, $2j - 1$은 $2j$와, $2j$는 $2j - 1$과 인접하지 않으므로 $H$는 거짓이다.

**(2)** 성립한다고 하자. $\mathfrak{M}_k$는 $T_{\mathrm{gr}}$의 모형이고 $H$가 참이므로 모두 $T$의 모형이다. [[union-of-an-elementary-chain|초등 사슬의 합집합]]의 (3)에 의해 $\mathfrak{M}_\infty$도 $T$의 모형이다. $T_{\mathrm{gr}}$의 두 문장도 이 꼴($m = 0$)이므로 $\mathfrak{M}_\infty$는 $T_{\mathrm{gr}}$의 모형이다. 그러면 $\mathfrak{M}_\infty \models H$여야 하므로 (1)과 모순이다.

**(3)** 문장은 $G = \forall x_1 \forall x_2 \exists x_3 (x_1 \mathrel{\tilde{R}} x_3 \land x_2 \mathrel{\tilde{R}} x_3)$이다.

$k = 1$이면 꼭짓점 $1$에 이웃이 없으므로 거짓이다. $k = 2$이면 변이 $\{1, 3\}$, $\{2, 3\}$이고 $1$과 $3$ 모두와 인접한 꼭짓점이 없으므로 거짓이다.

$k \ge 3$이면 참이다. $u, v \in V_k$가 주어졌다고 하자. $u$가 $2j - 1$이나 $2j$일 때 $u$와 인접하지 않는 것은 이 두 수뿐이고 $v$에서도 같다. 그래서 $j$ 두 개 이하를 피하면 되는데, $V_k$에는 $\{1, 2\}$, $\{3, 4\}$, $\{5\}$에서 온 서로 다른 $j$가 적어도 세 개 있다. 피한 $j$의 수 하나가 $u$, $v$ 모두와 인접한다.

$\mathfrak{M}_3, \mathfrak{M}_4, \dots$도 부분구조의 사슬이고 합집합은 $\mathfrak{M}_\infty$이다. $G$는 초등 사슬의 합집합의 (3)의 꼴이므로 $\mathfrak{M}_\infty$에서도 참이다. 답은 $k \ge 3$인 모든 $\mathfrak{M}_k$이고, $\mathfrak{M}_\infty$에서도 참이다.
:::

:::exercise[자연수의 순서와 초등 동치인 구조에 유리수 넣기]
$(\mathbb{N}, \le)$를 $L_<$-구조로 본 것을 $\mathfrak{A}$라 하자.

1. $(E, \preceq)$가 공집합이 아닌 가산 전순서집합이면, 이것을 $L_<$-구조로 본 것이 $\mathfrak{A}$와 초등 동치이고 정의역이 가산인 어떤 $L_<$-구조에 매장됨을 보여라.
2. $(\mathbb{Q}, \le)$를 $L_<$-구조로 본 것에서 $\mathfrak{A}$로의 매장은 없음을 보여라.
3. $h$가 $(\mathbb{Q}, \le)$를 $L_<$-구조로 본 것에서 $\mathfrak{B} \equiv \mathfrak{A}$인 $\mathfrak{B}$로의 매장이라 하자. $\mathfrak{B}$의 정의역에는 $h(\mathbb{Q})$에 들지 않는 원소가 무한히 많음을 보여라.
:::

:::solution
**(1)** $(E, \preceq)$를 $L_<$-구조로 본 것을 $\mathfrak{E}$, 전사 $\mathbb{N} \to E$ 하나를 $e$라 하고, [[diagram-method|도표 방법]]의 (3)을 $\mathfrak{E}$와 $T = \operatorname{Th}(\mathfrak{A})$에 쓴다. $L_<$에 항 기호가 없으므로 [[substructure|부분구조와 매장]]의 (5)의 (iv)와 (6)의 (i)에 의해, $\{e(1), \dots, e(n)\}$이 생성하는 부분구조는 이 유한집합에 $\preceq$를 제한한 전순서집합이다. 그 원소를 작은 것부터 $b_1 \prec \cdots \prec b_r$로 늘어놓고 $b_i$에 $i$를 대응시키면 $\mathfrak{A}$로의 매장이고, $\mathfrak{A}$는 $T$의 모형이다. 따라서 $\mathfrak{E}$는 정의역이 가산인 $T$의 어떤 모형에 매장된다. [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (2)에 의해 그 모형은 $\mathfrak{A}$와 초등 동치이다.

**(2)** $h$가 그런 매장이면 $h(0) > h(-1) > h(-2) > \cdots$이다. 이것은 $h(0)$보다 작은 자연수가 무한히 많다는 뜻이므로 모순이다.

**(3)** $\mathfrak{A}$에서는 전순서의 이론 $T_{\mathrm{lin}}$과 "모든 원소에 바로 다음 원소가 있다"는 문장
$$
\begin{aligned}
\forall x_1 \exists x_2 \bigl(&x_1 \mathrel{\dot{<}} x_2 \land \neg\, \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \\
&\land\ x_3 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
$$
이 참이므로 $\mathfrak{B}$에서도 참이다. $\mathfrak{B}$를 전순서집합으로 보고 그 엄격한 순서를 $\prec$로 쓴다. $q \in \mathbb{Q}$에 대하여 $h(q)$의 바로 다음 원소를 $c_q$라 하자. $c_q = h(p)$인 $p \in \mathbb{Q}$가 있으면 $h(q) \prec h(p)$에서 $q < p$이고, $r = \frac{p + q}{2}$에서 $h(q) \prec h(r) \prec h(p) = c_q$이므로 $c_q$가 바로 다음 원소라는 것과 모순이다. 그래서 $c_q \notin h(\mathbb{Q})$이다.

$q < p$이면 $h(q) \prec h(p)$이고 $c_q$는 $h(q)$의 바로 다음 원소이므로 $c_q \preceq h(p) \prec c_p$이다. 곧 $q$에 $c_q$를 대응시키는 함수는 단사이고 $\mathbb{Q}$는 무한집합이므로, $h(\mathbb{Q})$에 들지 않는 원소가 무한히 많다.
:::
