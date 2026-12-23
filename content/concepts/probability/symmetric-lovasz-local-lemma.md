---
title: 로바스 국소 보조정리의 대칭 꼴
title_en: Symmetric Lovász Local Lemma
aliases: [대칭 국소 보조정리, symmetric local lemma, symmetric Lovász local lemma]
kind: theorem
field: probability
msc: ["05D40", "60C05"]
level: undergrad
summary: 유한 개의 사건의 확률이 모두 p 이하이고 저마다 많아야 d 개를 뺀 나머지 사건들의 모임 전체와 독립이며 e·p·(d + 1) ≤ 1 이면, 어느 사건도 일어나지 않을 확률이 0 보다 크다. 명시적인 아래쪽 어림과, 유한집합의 색칠에 바로 쓸 수 있는 꼴을 함께 둔다.
requires: [discrete-probability-space, independence-from-a-family-of-events, real-power, number-of-elements-is-unique, independent-random-variables, lovasz-local-lemma, laws-of-exponential-function]
proof: full
sources:
  - ref: alam-lovasz-local-lemma
    loc: 2절 The Lemma, Corollary 2.2 와 그 증명 (p. 3)
    checked: original
    note: "출처 Corollary 2.2(p. 3)는 같은 조건 ep(d + 1) ≤ 1 과 같은 결론(확률이 0 보다 크다)을 진술하고, 모든 x_i 를 1/(d + 1) 로 두어 증명한다. 출처의 Lemma 2.1 은 x_i < 1 을 요구하므로 d = 0 이면 x_i = 1 이 되어 그대로는 쓸 수 없다. 이 항목은 x_i 를 ep 로 두어 (1)의 어림을 얻고, d = 0 인 경우를 x_i = p 로 따로 증명한다."
  - ref: keller-trotter-applied-combinatorics
    loc: The Lovász Local Lemma, source/s_kitchensink_lovasz-local.ptx:90–113
    checked: original
    note: "출처 90–111행의 대칭판은 0 < p < 1, d ≥ 1, ep(d + 1) < 1 을 가정하고 x(E) = 1/(d + 1) 로 두어 비대칭판에서 이끌어 낸다. 이 항목은 등호와 p = 0, d = 0 을 허락한다. 출처 112–113행은 조건을 4pd < 1 로 쓰는 다른 꼴이 응용에 많이 쓰인다고 적는다. 이 항목은 그 꼴을 싣지 않는다."
  - ref: afp-ramsey-and-random-graphs
    loc: thys/Lovasz_Local/Lovasz_Local_Lemma.thy:435–501, 503–585, 674–703
    checked: original
    note: "출처의 정리 lovasz_local_symmetric_dep_graph 는 공집합이 아닌 유한한 사건의 모임에 대해 exp(1)·p·(d + 1) ≤ 1 이라는 조건으로 같은 결론을 형식 증명하고, d = 0 인 경우를 서로 독립인 사건의 경우로 따로 다룬다. 674 의 lovasz_local_symmetric 은 그래프 없이, 사건마다 나머지 가운데 많아야 d 개를 뺀 모임과 독립이라는 가정으로 쓴 꼴이고 이 항목의 가정과 같은 모양이다. 503–585 와 689–703 은 d ≥ 1 과 4pd ≤ 1 을 가정하는 꼴이다."
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "5.3절 Corollaries and Variations, Corollary 5.3 (p. 9); 5.3.1, 5.3.2 (p. 10)"
    checked: original
    note: "Corollary 5.3(p. 9)은 사건마다 나머지 가운데 많아야 d 개를 뺀 모임과 mutually independent 이고 확률이 p 이하이며 ep(d + 1) ≤ 1 이면 모두 피할 확률이 0 보다 크다는 것으로, (1)과 같은 가정과 결론이다. p. 10 은 d = 0 을 따로 나누어 증명한다고 적고, 조건을 4pd ≤ 1 로 바꾼 꼴은 d > 0 일 때만 성립한다고 적는다. 이 항목의 (1)은 아래쪽 어림을 식으로 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 번호 붙은 사건의 모임, "모임 전체와 독립", "$J$의 좌표로 정해진다", "$K$ 위의 값으로 정해진다"는 [[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]의 것이다. 수 $e = \exp(1)$은 [[real-power|양수의 실수 거듭제곱]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

$I$를 유한집합, $(A_i)_{i \in I}$를 이산 확률공간 $(\Omega, m)$의 사건의 모임이라 하자. $d$를 $0$ 이상인 정수, $p$를 $0$ 이상인 실수라 하고
$$
e\,p\,(d + 1) \le 1
$$
이라 하자. 모든 $i \in I$에서 $P(A_i) \le p$라 하자.

다음이 성립한다. (1)과 (2)에서는 $i \in I$마다 집합 $J_i \subseteq I - \{i\}$가 정해져 있고, $|J_i| \le d$이며 $A_i$가 $(A_j)_{j \in I - (J_i \cup \{i\})}$ 전체와 독립이라고 가정한다.

1. (아래쪽 어림) 어느 $A_i$도 일어나지 않는다는 사건을 $N = \bigcap_{i \in I}(\Omega - A_i)$라 하자. $d \ge 1$이면
   $$
   \begin{aligned}
   P(N) &\ge (1 - ep)^{|I|} \\
   &\ge \Bigl(\frac{d}{d + 1}\Bigr)^{|I|} > 0
   \end{aligned}
   $$
   이다. $d = 0$이면 $p < 1$이고 $P(N) \ge (1 - p)^{|I|} > 0$이다.
2. (모두 피하기) 어느 $A_i$에도 들지 않는 $\omega \in \Omega$가 있다.
3. (서로 독립인 함수의 좌표) $n$을 자연수, $W$를 집합이라 하고 $X_1, \dots, X_n : \Omega \to W$를 [[independent-random-variables|서로 독립]]인 함수라 하자. $i \in I$마다 $K_i \subseteq \{1, \dots, n\}$이 정해져 있고, $A_i$는 $K_i$의 좌표로 정해지며, $K_i \cap K_j \ne \emptyset$인 $j \in I - \{i\}$가 많아야 $d$개라 하자. 그러면 이 $j$들의 집합을 $J_i$로 두어 (1)과 (2)가 성립한다.
4. (유한집합의 색칠) $V$를 유한집합, $C$를 공집합이 아닌 유한집합이라 하고 $\Omega = C^V$ 위의 균등 확률공간을 보자. $i \in I$마다 $K_i \subseteq V$가 정해져 있고, $A_i$는 $K_i$ 위의 값으로 정해지며, $K_i \cap K_j \ne \emptyset$인 $j \in I - \{i\}$가 많아야 $d$개라 하자. 그러면 이 $j$들의 집합을 $J_i$로 두어 (1)과 (2)가 성립한다. 특히 어느 $A_i$에도 들지 않는 함수 $h : V \to C$가 있다.

$I = \emptyset$이어도 된다. 조건 $e\,p\,(d + 1) \le 1$에는 사건의 개수 $|I|$가 들어가지 않는다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; indexed families of events, being mutually independent of a family, being determined by the coordinates in $J$, and being determined by the values on $K$ are as in the entry on independence from a family of events. The number $e = \exp(1)$ is as in the entry on real powers of positive numbers, and the number of elements $|A|$ is as in the entry on it.

Let $I$ be a finite set and $(A_i)_{i \in I}$ a family of events of a discrete probability space $(\Omega, m)$. Let $d$ be an integer with $d \ge 0$ and $p$ a real number with $p \ge 0$, and suppose
$$
e\,p\,(d + 1) \le 1.
$$
Suppose $P(A_i) \le p$ for every $i \in I$.

The following hold. In (1) and (2) we assume that for each $i \in I$ a set $J_i \subseteq I - \{i\}$ is given such that $|J_i| \le d$ and $A_i$ is mutually independent of $(A_j)_{j \in I - (J_i \cup \{i\})}$.

1. (Lower bound) Let $N = \bigcap_{i \in I}(\Omega - A_i)$ be the event that no $A_i$ occurs. If $d \ge 1$, then
   $$
   \begin{aligned}
   P(N) &\ge (1 - ep)^{|I|} \\
   &\ge \Bigl(\frac{d}{d + 1}\Bigr)^{|I|} > 0.
   \end{aligned}
   $$
   If $d = 0$, then $p < 1$ and $P(N) \ge (1 - p)^{|I|} > 0$.
2. (Avoiding all events) There is $\omega \in \Omega$ that belongs to no $A_i$.
3. (Coordinates of independent functions) Let $n$ be a natural number, $W$ a set, and $X_1, \dots, X_n : \Omega \to W$ mutually independent functions. Suppose that for each $i \in I$ a set $K_i \subseteq \{1, \dots, n\}$ is given such that $A_i$ is determined by the coordinates in $K_i$, and there are at most $d$ indices $j \in I - \{i\}$ with $K_i \cap K_j \ne \emptyset$. Then (1) and (2) hold with $J_i$ the set of these $j$.
4. (Colorings of a finite set) Let $V$ be a finite set and $C$ a nonempty finite set, and consider the uniform probability space on $\Omega = C^V$. Suppose that for each $i \in I$ a set $K_i \subseteq V$ is given such that $A_i$ is determined by the values on $K_i$, and there are at most $d$ indices $j \in I - \{i\}$ with $K_i \cap K_j \ne \emptyset$. Then (1) and (2) hold with $J_i$ the set of these $j$. In particular there is a function $h : V \to C$ that belongs to no $A_i$.

The case $I = \emptyset$ is allowed. The number $|I|$ of events does not appear in the condition $e\,p\,(d + 1) \le 1$.
:::

## 직관

피하고 싶은 일이 아주 많지만 하나하나는 드물게 일어나고, 저마다 몇 개의 다른 일하고만 얽혀 있다고 합시다. [[lovasz-local-lemma|로바스 국소 보조정리]]는 이런 때 모든 일을 한꺼번에 피할 수 있다고 말하지만, 쓰려면 사건마다 $x_i$를 골라야 합니다. 사건들이 비슷하게 생겼으면 $x_i$를 모두 같은 수로 두면 되고, 그러면 확인할 것은 $e\,p\,(d + 1) \le 1$ 하나로 줄어듭니다. 드문 정도 $p$와 얽힌 정도 $d$만 맞서고, 사건이 모두 몇 개인지는 상관이 없습니다.

수 $e$는 $\bigl(1 - \frac{1}{d + 1}\bigr)^d$이 $d$가 아무리 커도 $1/e$ 아래로 내려가지 않는다는 데서 옵니다. 이웃 $d$개가 저마다 $\frac{1}{d + 1}$만큼씩 깎아도 전체로는 많아야 $e$배의 손해입니다.

(3)과 (4)는 실제로 쓰는 꼴입니다. 무작위로 색을 칠할 때 "이 자리들의 색만 보면 일어났는지 알 수 있는 일"을 피하려 한다면, 얽힘을 세는 일은 자리가 겹치는 짝을 세는 일이 됩니다.

## 증명

:::idea
$d \ge 1$이면 모든 $x_i$를 $ep$로 두고 국소 보조정리를 쓴다. 필요한 것은 $(1 - ep)^d \ge 1/e$이고, 이것은 $1 + x \le \exp(x)$에서 나온다. $d = 0$이면 $x_i = p$로 둔다. (3)과 (4)는 겹치지 않는 자리로 정해지는 사건의 독립에서 나온다.
:::

:::hint
$ep \le \frac{1}{d + 1}$이므로 $1 - ep \ge \frac{d}{d + 1}$이다. $\bigl(1 + \frac{1}{d}\bigr)^d$은 얼마 이하인가?
:::

:::hint
$d = 0$이고 $p = 1/e$이면 $ep = 1$이다. 이때는 $x_i$를 무엇으로 두어야 하는가?
:::

:::proof
**(가) 사건의 번호.** $n = |I|$라 하고 전단사 $\sigma : \{1, \dots, n\} \to I$를 하나 잡아 $A_{\sigma(1)}, \dots, A_{\sigma(n)}$에 [[lovasz-local-lemma|로바스 국소 보조정리]]를 쓴다. 번호 $k$의 이웃은 $\{l : \sigma(l) \in J_{\sigma(k)}\}$이고, 이것은 원소를 $|J_{\sigma(k)}| \le d$개 갖는다. 번호를 바꾸어도 어떤 사건들의 교집합인지는 바뀌지 않으므로 그 정리의 (독립)은 이 항목의 가정과 같다. $x$를 $0 \le x \le 1$인 실수라 하고 모든 $x_k$를 $x$로 두면, 그 정리의 (1)에 의해 이웃에 대한 곱은 $(1 - x)$를 이웃의 개수만큼 거듭제곱한 것이고 $(1 - x)^d$ 이상이다. 따라서 (크기)에는
$$
p \le x\,(1 - x)^d
$$
이면 충분하고, 이때 그 정리의 (3)에 의해 $P(N) \ge (1 - x)^{|I|}$이다.

**1의 증명.** $d \ge 1$이라 하자. $x = ep$로 두면 가정에서 $0 \le x \le \frac{1}{d + 1}$이므로 $1 - x \ge \frac{d}{d + 1} > 0$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (3)에 의해
$$
\begin{aligned}
\Bigl(\frac{d + 1}{d}\Bigr)^d &= \Bigl(1 + \frac{1}{d}\Bigr)^d \\
&\le \exp\Bigl(\frac{1}{d}\Bigr)^d = e
\end{aligned}
$$
이므로 역수를 잡으면 $(1 - x)^d \ge \bigl(\frac{d}{d + 1}\bigr)^d \ge \frac{1}{e}$이다. 따라서 $x\,(1 - x)^d \ge ep \cdot \frac{1}{e} = p$이고, (가)에 의해 $P(N) \ge (1 - ep)^{|I|} \ge \bigl(\frac{d}{d + 1}\bigr)^{|I|} > 0$이다.

$d = 0$이면 $ep \le 1$이고 양수의 실수 거듭제곱의 (8)에 의해 $e > 2$이므로 $p < 1$이다. $x = p$로 두면 $x\,(1 - x)^0 = p$이므로 (가)에 의해 $P(N) \ge (1 - p)^{|I|} > 0$이다.

**2의 증명.** 이산 확률공간의 (1)에 의해 공집합의 확률은 $0$이므로 $N$은 공집합이 아니다.

**3과 4의 증명.** $J_i = \{j \in I - \{i\} : K_i \cap K_j \ne \emptyset\}$으로 두면 $|J_i| \le d$이다. $j \in I - (J_i \cup \{i\})$이면 $K_i \cap K_j = \emptyset$이므로, 사건들의 모임 전체와 독립인 사건의 (4)의 (iii)과 (5)의 (ii)에 의해 두 경우 모두 $A_i$는 $(A_j)_{j \in I - (J_i \cup \{i\})}$ 전체와 독립이다. 따라서 (1)과 (2)의 가정이 성립한다.
:::

## 예시와 반례

:::example[둥글게 놓인 점의 색칠]
둥글게 놓인 점 $n$개($n \ge 3$)를 아홉 색으로 칠해 옆에 있는 두 점의 색이 늘 다르게 할 수 있음을 (4)로 보입시다. 옆에 있는 두 점의 짝 $n$개를 번호로 삼고, $A_i$를 짝 $i$의 두 점의 색이 같은 사건이라 하면 $P(A_i) = 1/9$입니다. $A_i$는 짝 $i$의 두 점 위의 값으로 정해지고, 점을 함께 쓰는 다른 짝은 $2$개입니다. $e \cdot \frac{1}{9} \cdot 3$은 약 $0.906$으로 $1$ 이하이므로 그런 색칠이 있습니다. $n$이 백만이어도 색은 아홉이면 됩니다. 물론 직접 칠하면 세 색으로 충분합니다. 정리는 넉넉한 어림을 주는 대신 색칠을 만드는 방법을 생각하지 않아도 되게 해 줍니다.
:::

:::example[확률을 더하는 방법과 견주기]
바로 위의 예에서 $A_i$의 확률을 모두 더하면 $n/9$입니다. 이것이 $1$보다 작은 것은 $n \le 8$일 때뿐이므로, 확률의 합이 $1$보다 작다는 것으로는 $n \ge 9$를 다룰 수 없습니다. 대칭 꼴은 $n$에 상관없이 쓸 수 있습니다. 그 대신 (1)이 주는 아래쪽 어림 $(1 - e/9)^n$은 $n$이 커지면 $0$에 가까워집니다. $1 - e/9$는 약 $0.698$입니다. 무작위로 칠해서 성공할 확률이 크다고 말하는 정리가 아닙니다.
:::

:::counterexample[조건에서 $e$를 빼면 안 되는 예]
$n \ge 2$라 하고 $\Omega = \{1, \dots, n\}$ 위의 균등 확률공간에서 $A_i = \{i\}$라 합시다. $p = 1/n$이고, 나머지를 모두 이웃으로 두면 $d = n - 1$이며 독립에 대한 가정은 저절로 성립합니다. $p\,(d + 1) = 1$입니다. 그런데 어느 결과도 어떤 $A_i$에 들므로 $N = \emptyset$입니다. 조건을 $p\,(d + 1) \le 1$로 줄이면 정리는 거짓입니다.
:::

## 확인 질문

:::check[$d = 0$일 때 조건 $ep \le 1$ 대신 $p < 1$만 가정해도 (2)가 성립하는가?]
성립합니다. $d = 0$이면 모든 $J_i$가 공집합이므로, 증명의 $x = p$를 그대로 쓸 수 있습니다. $ep \le 1$은 $p < 1$을 얻는 데만 쓰였습니다.
:::

:::check[$d = 5$이면 $p$가 얼마 이하일 때 정리를 쓸 수 있는가?]
$6ep \le 1$에서 $p \le \frac{1}{6e}$이고, 이것은 약 $0.0613$입니다. 예컨대 $p = 1/16 = 0.0625$는 조금 모자라고 $p = 1/17$이면 쓸 수 있습니다.
:::
