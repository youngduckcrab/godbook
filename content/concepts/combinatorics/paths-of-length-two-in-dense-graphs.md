---
title: 쌍이 많은 관계의 공통 이웃
title_en: Common Neighbours in a Dense Bipartite Relation
aliases: [길이 2인 걸음 보조정리, 이분 그래프의 공통 이웃 보조정리, paths of length two, common neighbours lemma]
kind: lemma
field: combinatorics
msc: ["05C35", "11B30"]
level: undergrad
summary: 유한집합 X 와 Y 사이의 관계가 가능한 쌍의 일정한 비율 이상을 담으면, X 의 큰 부분집합 가운데 거의 모든 쌍이 Y 에서 공통 이웃을 많이 갖는 것이 있음을 평균 논법으로 증명한다. 그 부분집합은 Y 의 한 원소의 이웃 전체로 잡을 수 있다.
requires: [finite-set, double-counting, sum-over-a-finite-set, energy-and-sumset-size, square-root-exists, order-properties-of-reals]
proof: full
sources:
  - ref: afp-additive-combinatorics
    loc: "Balog_Szemeredi_Gowers_Main_Proof.thy:26–172 (proportion_bad_pairs_subset_bipartite)"
    checked: original
    note: "출처는 관계의 밀도를 δ, 나쁜 쌍의 문턱을 상수 c 로 두고 나쁜 쌍의 비율이 2c/δ² 이하라고 적는다. c = εδ²/2 로 두면 이 항목의 꼴이다. 출처는 Y 의 원소를 고르게 뽑을 때의 기댓값으로 증명하고, 이 항목은 같은 평균 논법을 유한 합으로 적었다. 밀도 대신 그 하한 c 를 쓰는 것과, 부분집합이 한 원소의 이웃 전체라는 것을 진술에 넣은 것이 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$X$, $Y$가 공집합이 아닌 [[finite-set|유한집합]]이고 $R \subseteq X \times Y$라 하자. [[double-counting|두 가지로 세기]]에서처럼 $x \in X$, $y \in Y$에 대하여
$$
\begin{aligned}
R_x &= \{y' \in Y : (x, y') \in R\}, \\
R^y &= \{x' \in X : (x', y) \in R\}
\end{aligned}
$$
로 쓴다. $R_x \cap R_{x'}$은 $x$와 $x'$의 **공통 이웃** 전체의 집합이다. $c$와 $\varepsilon$이 양의 실수이고
$$
|R| \ge c\,|X|\,|Y|
$$
라 하자. $|R| \le |X|\,|Y|$이므로 $c \le 1$이다. $X$의 원소의 순서쌍 $(x, x')$이
$$
|R_x \cap R_{x'}| < \frac{\varepsilon c^2 |Y|}{2}
$$
를 만족하면 **나쁜 쌍**이라 하자. 그러면 다음을 만족하는 $y \in Y$가 있다. $X' = R^y$로 두면

1. $|X'| \ge \dfrac{c\,|X|}{\sqrt{2}}$이다. 특히 $X' \ne \emptyset$이다.
2. $X' \times X'$에 속하는 나쁜 쌍은 $\varepsilon |X'|^2$개 이하이다.
:::

:::english
Let $X$, $Y$ be nonempty finite sets and let $R \subseteq X \times Y$. As in the entry on double counting, for $x \in X$ and $y \in Y$ write
$$
\begin{aligned}
R_x &= \{y' \in Y : (x, y') \in R\}, \\
R^y &= \{x' \in X : (x', y) \in R\}.
\end{aligned}
$$
$R_x \cap R_{x'}$ is the set of all **common neighbours** of $x$ and $x'$. Let $c$ and $\varepsilon$ be positive real numbers with
$$
|R| \ge c\,|X|\,|Y|.
$$
Since $|R| \le |X|\,|Y|$, we have $c \le 1$. Call an ordered pair $(x, x')$ of elements of $X$ a **bad pair** if
$$
|R_x \cap R_{x'}| < \frac{\varepsilon c^2 |Y|}{2}.
$$
Then there is $y \in Y$ such that, with $X' = R^y$, the following hold.

1. $|X'| \ge \dfrac{c\,|X|}{\sqrt{2}}$. In particular $X' \ne \emptyset$.
2. At most $\varepsilon |X'|^2$ bad pairs belong to $X' \times X'$.
:::

## 직관

$X$를 사람, $Y$를 동아리라 하고, $(x, y) \in R$을 "$x$가 $y$의 회원이다"라고 읽어 봅시다. $R_x$는 $x$가 든 동아리의 집합이고, $R^y$는 $y$의 회원 전체입니다. 나쁜 쌍은 함께 든 동아리가 적은 두 사람입니다.

나쁜 쌍의 두 사람은 함께 든 동아리가 적으므로, 동아리 하나를 아무렇게나 뽑았을 때 둘이 함께 그 회원일 가능성이 낮습니다. 한편 회원 관계가 많으면 동아리의 평균 회원 수가 큽니다. 그래서 회원은 많고 나쁜 쌍은 적은 동아리가 있습니다. 그 동아리의 회원 전체가 $X'$입니다.

"나쁜 쌍이 하나도 없는" 큰 부분집합까지 얻지는 못합니다. 이 보조정리가 말하는 것은 나쁜 쌍의 비율이 $\varepsilon$ 이하라는 것이고, $\varepsilon$은 마음대로 작게 정할 수 있습니다. 대신 $\varepsilon$을 줄이면 좋은 쌍이 보장받는 공통 이웃의 수 $\varepsilon c^2|Y|/2$도 함께 줄어듭니다.

## 증명

:::idea
$y$마다 "$|R^y|^2$에서 $R^y \times R^y$ 안의 나쁜 쌍의 개수의 $1/\varepsilon$배를 뺀 수"를 생각하고, 그 평균이 크다는 것을 보입니다.
:::

:::hint
나쁜 쌍 $(x, x')$이 $R^y \times R^y$에 속하는 $y$의 개수는 $|R_x \cap R_{x'}|$입니다.
:::

:::hint
$\sum_{y \in Y} |R^y| = |R|$에서 $\sum_{y \in Y} |R^y|^2$의 아래쪽 어림을 얻으세요.
:::

:::proof
나쁜 쌍 전체의 집합을 $W \subseteq X \times X$라 하고, $y \in Y$마다
$$
W_y = W \cap (R^y \times R^y)
$$
라 하자.

두 가지로 세기의 (3)에 의해 $\sum_{y \in Y} |R^y| = |R| \ge c\,|X|\,|Y|$이다. [[energy-and-sumset-size|덧셈 에너지와 덧셈집합의 크기]]의 (1)을 $Y$ 위의 함수 $|R^y|$에 쓰고 $|Y| > 0$으로 나누면
$$
\begin{aligned}
\sum_{y \in Y} |R^y|^2 &\ge \frac{|R|^2}{|Y|} \\
&\ge c^2 |X|^2 |Y|
\end{aligned}
$$
이다.

$(x, x') \in W$와 $y \in Y$에 대하여 $(x, x') \in R^y \times R^y$인 것은 정확히 $y \in R_x \cap R_{x'}$일 때이다. $W \times Y$의 부분집합 $\{(w, y) : w \in W_y\}$를 두 가지로 세면, 두 가지로 세기의 (3)과 나쁜 쌍의 정의에 의해
$$
\begin{aligned}
\sum_{y \in Y} |W_y| &= \sum_{(x, x') \in W} |R_x \cap R_{x'}| \\
&\le |W| \cdot \frac{\varepsilon c^2 |Y|}{2} \\
&\le \frac{\varepsilon c^2 |X|^2 |Y|}{2}
\end{aligned}
$$
이다. $W = \emptyset$이면 첫 두 수는 $0$이다. 두 부등식과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{y \in Y} \Bigl(|R^y|^2 - \frac{|W_y|}{\varepsilon}\Bigr) \\
&\quad \ge c^2|X|^2|Y| - \frac{c^2|X|^2|Y|}{2} \\
&\quad = |Y| \cdot \frac{c^2|X|^2}{2}
\end{aligned}
$$
이다. 모든 $y \in Y$에서 괄호 안의 수가 $c^2|X|^2/2$보다 작으면, $Y$가 공집합이 아니므로 왼쪽의 합은 $|Y| \cdot c^2|X|^2/2$보다 작아 모순이다. 따라서
$$
|R^y|^2 - \frac{|W_y|}{\varepsilon} \ge \frac{c^2|X|^2}{2}
$$
인 $y \in Y$가 있다. $X' = R^y$로 둔다.

$|W_y| \ge 0$이므로 $|X'|^2 \ge c^2|X|^2/2$이다. $\bigl(c\,|X|/\sqrt{2}\bigr)^2 = c^2|X|^2/2$이고 두 수가 음이 아니므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)에 의해 (1)을 얻는다($\sqrt{2}$는 [[square-root-exists|제곱근의 존재]]의 것이다). 오른쪽이 양수이므로 $X' \ne \emptyset$이다. 또 $c^2|X|^2/2 \ge 0$이므로 $|W_y| \le \varepsilon |X'|^2$이고, $W_y$는 $X' \times X'$에 속하는 나쁜 쌍 전체의 집합이므로 (2)이다.
:::

## 예시와 반례

:::example[두 덩어리로 나뉜 관계]
$X = X_1 \cup X_2$, $Y = Y_1 \cup Y_2$이고 $X_1$, $X_2$는 서로소이며 원소가 $k$개씩, $Y_1$, $Y_2$도 서로소이며 원소가 $k$개씩이라 합시다($k$는 자연수). $R = (X_1 \times Y_1) \cup (X_2 \times Y_2)$이면 $|R| = 2k^2 = \frac{1}{2}|X|\,|Y|$이므로 $c = \frac{1}{2}$로 둘 수 있습니다. $x \in X_1$, $x' \in X_2$이면 공통 이웃이 없으므로 $X \times X$의 쌍의 절반이 나쁜 쌍입니다. 그러나 아무 $y \in Y_1$을 잡으면 $X' = R^y = X_1$이고, $X_1$의 두 원소는 공통 이웃이 $k$개입니다. $\varepsilon \le 1$이면 $\varepsilon c^2|Y|/2 \le k/4$이므로 $X' \times X'$에는 나쁜 쌍이 없습니다.
:::

:::counterexample[모든 y 가 되는 것은 아닌 예]
보조정리의 $y$는 "있다"는 것이지 아무 $y$나 되는 것은 아닙니다. $X = \{1, 2, 3, 4\}$, $Y = \{1, 2\}$, $R = X \times \{1\}$이면 $|R| = 4 = \frac{1}{2} \cdot 8$이므로 $c = \frac{1}{2}$입니다. $y = 1$이면 $X' = X$이지만 $y = 2$이면 $R^y = \emptyset$이어서 (1)이 성립하지 않습니다.
:::

## 확인 질문

:::check[R 이 곱집합 전체이면 보조정리는 무엇을 주나요?]
$c = 1$로 둘 수 있고 모든 $y$에서 $R^y = X$입니다. 두 원소의 공통 이웃은 언제나 $|Y|$개이므로 $\varepsilon \le 2$이면 나쁜 쌍은 없습니다. 이 경우에는 $X' = X$이고 (1)의 어림 $|X|/\sqrt{2}$보다 큽니다.
:::

:::check[$|X| = 100$, $|Y| = 1000$, $c = 0.2$, $\varepsilon = 0.1$이면 좋은 쌍, 곧 나쁜 쌍이 아닌 쌍은 공통 이웃을 적어도 몇 개 갖나요?]
$\frac{\varepsilon c^2|Y|}{2} = \frac{0.1 \cdot 0.04 \cdot 1000}{2} = 2$이므로 $2$개 이상입니다. $\frac{20}{\sqrt{2}} > 14$이므로, 보조정리는 원소가 $15$개 이상이고 $X' \times X'$의 쌍 가운데 나쁜 쌍이 $10$퍼센트 이하인 $X'$이 있다고 말합니다.
:::
