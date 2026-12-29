---
title: 쌍이 많은 관계의 세 걸음
title_en: Walks of Length Three in a Dense Bipartite Relation
aliases: [길이 3인 걸음 보조정리, 이분 그래프의 길이 3인 경로 보조정리, paths of length three, walks of length three]
kind: lemma
field: combinatorics
msc: ["05C35", "11B30"]
level: undergrad
summary: 유한집합 X 와 Y 사이의 관계가 가능한 쌍의 일정한 비율 이상을 담으면, X 와 Y 의 큰 부분집합을 하나씩 잡아 그 사이의 모든 두 원소가 관계를 세 번 따라가는 방법을 많이 갖게 할 수 있음을 증명한다. 공통 이웃 보조정리에서 예외인 쌍까지 없애는 단계이다.
requires: [finite-set, double-counting, sum-over-a-finite-set, subset-of-finite-set, disjoint-union-count, square-root-exists, paths-of-length-two-in-dense-graphs]
proof: full
sources:
  - ref: afp-additive-combinatorics
    loc: "Balog_Szemeredi_Gowers_Main_Proof.thy:249–595 (walks_of_length_3_subsets_bipartite)"
    checked: original
    note: "같은 꼴의 정리이고, 차수가 작은 꼭짓점을 버린 뒤 길이 2 의 보조정리를 쓰는 순서도 같다. 출처의 상수는 밀도 δ 에 대하여 |X′| ≥ δ²|X|/16, |Y′| ≥ δ|Y|/4, 걸음의 수 ≥ δ⁶|X||Y|/2¹³ 이다. 이 항목은 버리고 남은 관계의 밀도를 따로 어림해 |X′| ≥ c|X|/8 과 c⁵|X||Y|/2¹² 을 얻는다. 그 어림과 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$X$, $Y$가 공집합이 아닌 [[finite-set|유한집합]]이고 $R \subseteq X \times Y$라 하자. $c$가 양의 실수이고
$$
|R| \ge c\,|X|\,|Y|
$$
라 하자. $|R| \le |X|\,|Y|$이므로 $c \le 1$이다. $x \in X$, $y \in Y$에 대하여
$$
\begin{aligned}
&P(x, y) \\
&\quad = \{(y', x') \in Y \times X : (x, y') \in R, \\
&\qquad (x', y') \in R,\ (x', y) \in R\}
\end{aligned}
$$
로 둔다. 곧 $P(x, y)$는 $x$에서 $y'$과 $x'$을 차례로 거쳐 $y$로 가는 **세 걸음** 전체의 집합이다. $x' = x$이거나 $y' = y$인 것도 센다. 그러면 $X' \subseteq X$와 $Y' \subseteq Y$가 있어 다음이 성립한다.

1. $|X'| \ge \dfrac{c\,|X|}{8}$이고 $|Y'| \ge \dfrac{c\,|Y|}{4}$이다.
2. 모든 $x \in X'$과 모든 $y \in Y'$에서
   $$
   |P(x, y)| \ge \frac{c^5\,|X|\,|Y|}{2^{12}}
   $$
   이다.
:::

:::english
Let $X$, $Y$ be nonempty finite sets and let $R \subseteq X \times Y$. Let $c$ be a positive real number with
$$
|R| \ge c\,|X|\,|Y|.
$$
Since $|R| \le |X|\,|Y|$, we have $c \le 1$. For $x \in X$ and $y \in Y$ put
$$
\begin{aligned}
&P(x, y) \\
&\quad = \{(y', x') \in Y \times X : (x, y') \in R, \\
&\qquad (x', y') \in R,\ (x', y) \in R\}.
\end{aligned}
$$
That is, $P(x, y)$ is the set of all **walks of three steps** from $x$ through $y'$ and $x'$, in this order, to $y$; those with $x' = x$ or $y' = y$ are counted as well. Then there are $X' \subseteq X$ and $Y' \subseteq Y$ such that the following hold.

1. $|X'| \ge \dfrac{c\,|X|}{8}$ and $|Y'| \ge \dfrac{c\,|Y|}{4}$.
2. For every $x \in X'$ and every $y \in Y'$,
   $$
   |P(x, y)| \ge \frac{c^5\,|X|\,|Y|}{2^{12}}.
   $$
:::

## 직관

[[paths-of-length-two-in-dense-graphs|쌍이 많은 관계의 공통 이웃]]에서처럼 $X$를 사람, $Y$를 동아리로 봅시다. 거기서는 회원 관계가 많으면 거의 모든 두 사람이 함께 든 동아리를 많이 갖는 큰 무리를 찾았습니다. 하지만 "거의 모든"이어서 예외인 쌍이 남습니다. 이 보조정리는 걸음을 하나 늘려 예외를 없앱니다.

사람 $x$에서 동아리 $y$로 가는 세 걸음은 "$x$와 함께 어떤 동아리 $y'$에 든 사람 $x'$이 $y$의 회원이다"라는 연결입니다. $x$에게 나쁜 상대가 적고 $y$의 회원이 많으면, $y$의 회원 가운데 $x$의 나쁜 상대가 아닌 사람 $x'$이 많이 남습니다. 그런 $x'$마다 $x$와 함께 든 동아리 $y'$이 많으므로 연결의 수도 많습니다.

그래서 $X'$은 나쁜 상대가 적은 사람들로, $Y'$은 회원이 많은 동아리들로 잡습니다. 두 조건은 한 사람, 한 동아리마다 따로 확인하는 것이어서, $X'$과 $Y'$의 모든 짝에서 한꺼번에 성립합니다.

## 증명

:::idea
이웃이 적은 $X$의 원소를 버리고 공통 이웃 보조정리를 쓴 뒤, 나쁜 상대가 많은 원소를 다시 버립니다. $Y'$은 남은 $X_2$ 안에 이웃이 많은 원소로 잡습니다.
:::

:::hint
$|R_x| < c|Y|/2$인 $x$를 모두 버려도 관계의 절반 이상이 남습니다.
:::

:::hint
나쁜 쌍이 $\frac{c}{16}|X_2|^2$개 이하이면, 나쁜 상대가 $\frac{c}{8}|X_2|$개보다 많은 $x$는 $X_2$의 절반을 넘지 못합니다.
:::

:::proof
$R_x$, $R^y$는 공통 이웃 보조정리의 진술의 것이다. 유한집합을 둘로 나누어 세는 데에는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)를 쓴다.

**첫째 단계: 이웃이 적은 원소를 버린다.** $X_1 = \{x \in X : |R_x| \ge c|Y|/2\}$라 하자. [[double-counting|두 가지로 세기]]의 (3)에 의해
$$
\begin{aligned}
\sum_{x \in X_1} |R_x| &= |R| - \sum_{x \in X - X_1} |R_x| \\
&\ge c\,|X|\,|Y| - |X| \cdot \frac{c|Y|}{2} \\
&= \frac{c\,|X|\,|Y|}{2}
\end{aligned}
$$
이다. 오른쪽이 양수이므로 $X_1 \ne \emptyset$이다. $R_1 = R \cap (X_1 \times Y)$라 하고 $c_1 = |R_1|/(|X_1|\,|Y|)$라 하면 $|R_1| = \sum_{x \in X_1} |R_x|$이므로
$$
c_1\,|X_1| \ge \frac{c\,|X|}{2}
$$
이고, $|X_1| \le |X|$이므로 $c_1 \ge c/2$이다. 이 단계에서 얻은 두 부등식을 (가)라 하자.

**둘째 단계: 공통 이웃 보조정리를 쓴다.** 공통 이웃 보조정리를 $X_1$, $Y$, $R_1$과 상수 $c_1$, $\varepsilon = c/16$에 쓴다. $x \in X_1$이면 $(R_1)_x = R_x$이므로, 나쁜 쌍은
$$
|R_x \cap R_{x'}| < \frac{c}{16} \cdot \frac{c_1^2|Y|}{2}
$$
인 쌍 $(x, x') \in X_1 \times X_1$이다. 보조정리가 주는 $X_1$의 부분집합을 $X_2$라 하자. (가)에 의해
$$
|X_2| \ge \frac{c_1|X_1|}{\sqrt{2}} \ge \frac{c\,|X|}{2\sqrt{2}}
$$
이고, $X_2 \times X_2$에 속하는 나쁜 쌍은 $\frac{c}{16}|X_2|^2$개 이하이다. $(x, x')$이 나쁜 쌍인 $x' \in X_2$를 $x$의 나쁜 상대라 하자.

**셋째 단계: X′ 을 정한다.** 나쁜 상대가 $\frac{c}{8}|X_2|$개 이하인 $x \in X_2$ 전체의 집합을 $X'$이라 하자. $X_2 - X'$의 원소마다 나쁜 상대가 $\frac{c}{8}|X_2|$개보다 많으므로, 나쁜 쌍을 첫째 성분으로 나누어 세면
$$
|X_2 - X'| \cdot \frac{c}{8}|X_2| \le \frac{c}{16}|X_2|^2
$$
이고 $|X_2 - X'| \le |X_2|/2$이다. $\sqrt{2} \le 2$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해
$$
|X'| \ge \frac{|X_2|}{2} \ge \frac{c\,|X|}{4\sqrt{2}} \ge \frac{c\,|X|}{8}
$$
이다.

**넷째 단계: Y′ 을 정한다.** $Y' = \{y \in Y : |R^y \cap X_2| \ge \frac{c}{4}|X_2|\}$라 하자. $X_2 \subseteq X_1$이므로 $X_2$의 원소 $x$마다 $|R_x| \ge c|Y|/2$이다. $R \cap (X_2 \times Y)$를 두 가지로 세면
$$
\begin{aligned}
\frac{c\,|X_2|\,|Y|}{2} &\le \sum_{x \in X_2} |R_x| \\
&= \sum_{y \in Y} |R^y \cap X_2| \\
&\le |Y'|\,|X_2| + |Y| \cdot \frac{c}{4}|X_2|
\end{aligned}
$$
이다. 마지막 부등식에서는 $y \in Y'$이면 $|R^y \cap X_2| \le |X_2|$를, $y \notin Y'$이면 $|R^y \cap X_2| < \frac{c}{4}|X_2|$를 썼다. $|X_2| > 0$으로 나누면 $|Y'| \ge c|Y|/4$이다. 셋째 단계와 함께 (1)을 얻는다.

**다섯째 단계: 세 걸음을 센다.** $x \in X'$, $y \in Y'$이라 하자. $R^y \cap X_2$의 원소 가운데 $x$의 나쁜 상대가 아닌 것 전체의 집합을 $Z$라 하면
$$
|Z| \ge \frac{c}{4}|X_2| - \frac{c}{8}|X_2| = \frac{c}{8}|X_2|
$$
이다. $x' \in Z$이면 $(x', y) \in R$이고 $(x, x')$은 나쁜 쌍이 아니므로, (가)의 $c_1 \ge c/2$에 의해 $R_x \cap R_{x'}$의 원소는
$$
\frac{c}{16} \cdot \frac{c_1^2|Y|}{2} \ge \frac{c}{16} \cdot \frac{c^2|Y|}{8} = \frac{c^3|Y|}{128}
$$
개 이상이다. $y' \in R_x \cap R_{x'}$이면 $(x, y') \in R$이고 $(x', y') \in R$이므로 $(y', x') \in P(x, y)$이다. $P(x, y)$를 둘째 성분으로 나누어 세면(두 가지로 세기의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1))
$$
\begin{aligned}
|P(x, y)| &\ge \frac{c}{8}|X_2| \cdot \frac{c^3|Y|}{128} \\
&\ge \frac{c^4|Y|}{2^{10}} \cdot \frac{c\,|X|}{2\sqrt{2}} \\
&\ge \frac{c^5\,|X|\,|Y|}{2^{12}}
\end{aligned}
$$
이다. 마지막 부등식에서 $2\sqrt{2} \le 4$를 썼다. $\sqrt{2} \le 2$인 것은 $2 \le 4$와 [[square-root-exists|제곱근의 존재]]의 (2)에서 나온다. 이것이 (2)이다.
:::

## 예시와 반례

:::example[관계가 곱집합 전체일 때]
$R = X \times Y$이면 $c = 1$이고 모든 $x$, $y$에서 $P(x, y) = Y \times X$입니다. 세 걸음의 수는 $|X|\,|Y|$이고, (2)의 어림은 그 $\frac{1}{4096}$입니다. 상수는 작지만 $|X|$와 $|Y|$에 따라 달라지지 않습니다.
:::

:::counterexample[X 와 Y 전체에서는 성립하지 않는 예]
부분집합으로 옮기지 않으면 세 걸음이 하나도 없는 짝이 있을 수 있습니다. $X = Y = \{1, 2\}$, $R = \{(1, 1), (2, 2)\}$라 합시다. $|R| = 2 = \frac{1}{2} \cdot 4$이므로 $c = \frac{1}{2}$입니다. $P(1, 2)$의 원소 $(y', x')$은 $(1, y') \in R$에서 $y' = 1$, $(x', 2) \in R$에서 $x' = 2$여야 하는데 $(2, 1) \notin R$이므로 $P(1, 2) = \emptyset$입니다. $X' = \{1\}$, $Y' = \{1\}$로 줄이면 $P(1, 1) = \{(1, 1)\}$입니다.
:::

## 확인 질문

:::check[$(x, y) \in R$이면 세 걸음이 적어도 하나 있나요?]
있습니다. $(y', x') = (y, x)$로 두면 세 조건이 모두 $(x, y) \in R$이 됩니다. 더 많게는 $P(x, y)$가 $R_x \times \{x\}$와 $\{y\} \times R^y$를 품습니다.
:::

:::check[$|X| = |Y| = n$이고 $c = \frac{1}{2}$이면 (2)는 세 걸음을 몇 개까지 보장하나요?]
$\frac{n^2}{2^5 \cdot 2^{12}} = \frac{n^2}{2^{17}}$개 이상입니다. $n = 2^{10}$이면 $2^3 = 8$개 이상입니다.
:::
