---
title: 퍼셉트론의 실수 한계
title_en: The Mistake Bound for the Perceptron
aliases: [퍼셉트론, 퍼셉트론 알고리즘, 퍼셉트론 수렴 정리, perceptron, perceptron algorithm, Novikoff theorem, perceptron convergence theorem]
kind: theorem
field: optimization
msc: ["68T05", "68W27"]
level: undergrad
summary: 틀릴 때마다 그 점에 라벨을 곱해 더하는 퍼셉트론 알고리즘이 틀리는 횟수를, 점들의 크기와 마진만으로 막는다. 마진이 있으면 횟수는 둘의 비의 제곱 이하이고 차원과 자료의 수는 나오지 않는다. 분리되지 않는 자료에서는 견줄 벡터의 힌지 손실이 더해진다. 분리 가능한 유한한 목록을 되풀이해 읽으면 분리하는 벡터를 찾고 멈춘다.
requires: [linear-classifier-and-margin, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, recursion-theorem, finite-sum-of-vectors, finite-sum-of-reals, maximum-of-finite-set, floor-function, square-root-exists, mathematical-induction, standard-inner-product, standard-basis]
proof: full
sources:
  - ref: orabona-online-learning
    loc: "8.2 The Perceptron Algorithm, Algorithm 8.2 p.143, Theorem 8.2 와 그 아래의 논의 p.144, 증명 pp.145–146, Remark 8.3 p.146"
    checked: original
    note: "알고리즘과 (2)는 출처와 같다. Theorem 8.2 는 힌지 손실의 q 제곱까지 다루며 (2)는 q = 1 인 경우이다. 힌지 손실의 합이 0 인 벡터가 있으면 횟수가 R²‖u‖² 이하라는 것이 (1)이다. 출처는 이 알고리즘을 걸음의 길이가 η 인 온라인 부분기울기법으로 읽고 η 를 가장 좋게 골라 (8.4)를 얻는다. 여기서는 노름의 제곱과 내적을 직접 어림해 같은 부등식을 얻는다. 틀린 점에서만 벡터를 고치므로 걸음의 길이를 바꾸어도 횟수가 같다는 것은 p.144 에 있다. 비고 '걸음의 길이'가 이 내용이다. Remark 8.3 은 어긋난 부등식을 하나씩 골라 그 벡터를 더하면 유한 번 만에 모든 부등식을 만족하는 벡터를 얻는다는 것이고, (3)은 목록을 차례로 되풀이해 읽어 분리하는 벡터를 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 실수 위의 [[inner-product-space|내적공간]]이고 $T$는 자연수이다. $(x_1, y_1), \dots, (x_T, y_T)$는 $V$의 라벨이 붙은 점의 목록이고, $R \ge 0$은 모든 $t$에서 $\lVert x_t \rVert \le R$인 실수이다. 라벨이 붙은 점의 목록, "틀린다", "분리한다", 마진 $\operatorname{mar}$와 힌지 손실 $\operatorname{hinge}$는 [[linear-classifier-and-margin|선형 분류기와 마진]]의 것이다.

**퍼셉트론 알고리즘.** $w_1 = 0_V$로 두고, $1 \le t \le T$인 $t$마다 차례로
$$
w_{t+1} =
\begin{cases}
w_t + y_tx_t & (y_t\langle w_t, x_t \rangle \le 0) \\
w_t & (y_t\langle w_t, x_t \rangle > 0)
\end{cases}
$$
로 정한다. 곧 $w_t$가 $(x_t, y_t)$에서 틀릴 때만 벡터를 고친다. 이것을 **퍼셉트론 알고리즘**(perceptron algorithm)이라 하고, $w_t$가 $(x_t, y_t)$에서 틀리는 번호 $t$의 개수를 **실수 횟수** $M$이라 한다.

다음이 성립한다.

1. (마진이 있는 경우) $u \in V$, $\lVert u \rVert = 1$이고 실수 $\gamma > 0$이 있어 모든 $t$에서 $y_t\langle u, x_t \rangle \ge \gamma$이면
   $$
   M \le \frac{R^2}{\gamma^2}
   $$
   이다.
2. (일반적인 경우) $u \in V$가 아무 벡터이고 $L = \sum_{t=1}^{T} \operatorname{hinge}(y_t\langle u, x_t \rangle)$이면
   $$
   \begin{aligned}
   M &\le L + \tfrac{1}{2}R^2\lVert u \rVert^2 \\
   &\quad + R\lVert u \rVert\sqrt{\tfrac{1}{4}R^2\lVert u \rVert^2 + L}
   \end{aligned}
   $$
   이다.
3. (되풀이해 읽기) $n$이 자연수이고 $(a_1, b_1), \dots, (a_n, b_n)$이 $V$의 분리 가능한 목록이며 $\rho = \max_i \lVert a_i \rVert$라 하자. 목록을 분리하는 $w \in V$를 하나 잡아 $\gamma = \operatorname{mar}(w)$라 하고, $N = \lfloor \rho^2/\gamma^2 \rfloor + 1$이라 하자. 이 목록을 처음부터 끝까지 $N$번 되풀이해 늘어놓은 길이 $nN$인 목록에 퍼셉트론 알고리즘을 쓰면, 한 번도 틀리지 않고 지나가는 회가 있다. 그 회를 시작할 때의 벡터는 $(a_1, b_1), \dots, (a_n, b_n)$을 분리하고, 그 뒤로는 벡터가 바뀌지 않는다.
:::

:::english
Let $V$ be a real inner product space and $T$ a natural number. Let $(x_1, y_1), \dots, (x_T, y_T)$ be a list of labelled points of $V$, and let $R \ge 0$ be a real number with $\lVert x_t \rVert \le R$ for every $t$. Lists of labelled points, erring, separating, the margin $\operatorname{mar}$ and the hinge loss $\operatorname{hinge}$ are as in the entry on linear classifiers and margins.

**Perceptron algorithm.** Put $w_1 = 0_V$ and, for $t = 1, \dots, T$ in turn,
$$
w_{t+1} =
\begin{cases}
w_t + y_tx_t & (y_t\langle w_t, x_t \rangle \le 0) \\
w_t & (y_t\langle w_t, x_t \rangle > 0).
\end{cases}
$$
So the vector is changed only when $w_t$ errs at $(x_t, y_t)$. This is the **perceptron algorithm**, and the number of indices $t$ at which $w_t$ errs at $(x_t, y_t)$ is the **number of mistakes** $M$.

The following hold.

1. (With a margin) If $u \in V$, $\lVert u \rVert = 1$ and there is a real $\gamma > 0$ with $y_t\langle u, x_t \rangle \ge \gamma$ for every $t$, then
   $$
   M \le \frac{R^2}{\gamma^2}.
   $$
2. (In general) If $u \in V$ is any vector and $L = \sum_{t=1}^{T} \operatorname{hinge}(y_t\langle u, x_t \rangle)$, then
   $$
   \begin{aligned}
   M &\le L + \tfrac{1}{2}R^2\lVert u \rVert^2 \\
   &\quad + R\lVert u \rVert\sqrt{\tfrac{1}{4}R^2\lVert u \rVert^2 + L}.
   \end{aligned}
   $$
3. (Repeated passes) Let $n$ be a natural number, let $(a_1, b_1), \dots, (a_n, b_n)$ be a separable list of $V$, and let $\rho = \max_i \lVert a_i \rVert$. Take a $w \in V$ separating the list, and put $\gamma = \operatorname{mar}(w)$ and $N = \lfloor \rho^2/\gamma^2 \rfloor + 1$. Run the perceptron algorithm on the list of length $nN$ obtained by going through this list $N$ times from beginning to end. Then some pass is completed without a mistake. The vector at the start of that pass separates $(a_1, b_1), \dots, (a_n, b_n)$, and it does not change afterwards.
:::

## 직관

벡터 $w_t$가 라벨 $1$인 점 $x_t$에서 틀렸다고 합시다. $x_t$를 더하면 $\langle w_t + x_t, x_t \rangle = \langle w_t, x_t \rangle + \lVert x_t \rVert^2$이므로, $x_t \ne 0_V$이면 그 점에서의 값이 옳은 쪽으로 옮겨 갑니다. 라벨이 $-1$이면 빼면 됩니다. 한 번 고쳤다고 그 점을 바로 맞히게 되는 것은 아니고, 전에 맞히던 점을 틀리게 될 수도 있습니다. 그런데도 마진이 있으면 틀리는 횟수에 한도가 있다는 것이 (1)입니다.

까닭은 두 가지 양이 자라는 빠르기가 다르기 때문입니다. 정답인 방향 $u$와의 내적 $\langle u, w_t \rangle$은 틀릴 때마다 $\gamma$ 이상 늘어납니다. 반면 $\lVert w_t \rVert$는 천천히 자랍니다. 틀린 순간에는 $y_tx_t$가 $w_t$와 직각이거나 둔각을 이루므로, 노름의 제곱이 $\lVert x_t \rVert^2$보다 더 늘지 않습니다. $M$번 틀린 뒤 내적은 $\gamma M$ 이상이고 노름은 $R\sqrt{M}$ 이하인데, 내적은 노름을 넘을 수 없습니다.

한계 $R^2/\gamma^2$에는 차원도 자료의 수도 없습니다. 점을 모두 같은 배로 늘이면 $R$와 $\gamma$가 함께 늘어나 한계가 그대로라는 것도 눈여겨볼 만합니다. (2)는 분리되지 않는 자료에서도 쓸 수 있는 꼴입니다. 견줄 벡터 $u$가 치른 힌지 손실 $L$만큼을 더 틀릴 수 있다고 봐주는 것이고, $L = 0$이면 $R^2\lVert u \rVert^2$이 됩니다.

## 증명

:::idea
실수 횟수를 $M$이라 할 때, $w_{T+1}$의 노름의 제곱은 $MR^2$ 이하이고 $u$와의 내적은 $M - L$ 이상이다. 코시–슈바르츠 부등식으로 둘을 이으면 $M$에 대한 이차부등식이 된다.
:::

:::hint
틀린 $t$에서 $\lVert w_t + y_tx_t \rVert^2$을 전개하고, 가운데 항의 부호를 봅시다.
:::

:::hint
$y_t\langle u, x_t \rangle \ge 1 - \operatorname{hinge}(y_t\langle u, x_t \rangle)$입니다. 틀린 번호에 대해서만 더해 봅시다. (1)은 $\gamma^{-1}u$에 (2)를 쓰면 나옵니다.
:::

:::proof
$w_1, \dots, w_{T+1}$은 [[recursion-theorem|재귀 정리]]에 의해 하나로 정해진다. 틀리는 번호 전체의 집합을 $E$라 하면 $|E| = M$이고, $w_{T+1}$은 $t \in E$에 대한 $y_tx_t$의 합이다.

**두 어림.** $t \in E$이면 $y_t\langle w_t, x_t \rangle \le 0$이고 $y_t^2 = 1$이므로 [[norm-in-inner-product-space|노름]]의 (5)에 의해
$$
\begin{aligned}
\lVert w_{t+1} \rVert^2 &= \lVert w_t \rVert^2 + 2y_t\langle w_t, x_t \rangle + \lVert x_t \rVert^2 \\
&\le \lVert w_t \rVert^2 + R^2
\end{aligned}
$$
이다. $t \notin E$이면 $\lVert w_{t+1} \rVert = \lVert w_t \rVert$이다. $\lVert w_1 \rVert = 0$이므로 귀납법으로 $\lVert w_{T+1} \rVert^2 \le MR^2$이다.

모든 실수 $s$에서 $\operatorname{hinge}(s) \ge 1 - s$이므로 $y_t\langle u, x_t \rangle \ge 1 - \operatorname{hinge}(y_t\langle u, x_t \rangle)$이다. $t \in E$에 대하여 더하면, 힌지 손실은 $0$ 이상이므로
$$
\begin{aligned}
\langle u, w_{T+1} \rangle &= \sum_{t \in E} y_t\langle u, x_t \rangle \\
&\ge M - L
\end{aligned}
$$
이다.

**(2).** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 두 어림에 의해 $M - L \le \lVert u \rVert\,\lVert w_{T+1} \rVert \le R\lVert u \rVert\sqrt{M}$이다. $c = R\lVert u \rVert$, $s = \sqrt{M}$이라 하면 $s^2 - cs - L \le 0$, 곧 $(s - \tfrac{c}{2})^2 \le \tfrac{c^2}{4} + L$이다. $L \ge 0$이므로 $s \le \tfrac{c}{2} + \sqrt{\tfrac{c^2}{4} + L}$이고, 두 쪽이 모두 $0$ 이상이므로 제곱하면
$$
\begin{aligned}
M &\le \tfrac{c^2}{4} + c\sqrt{\tfrac{c^2}{4} + L} + \tfrac{c^2}{4} + L \\
&= L + \tfrac{c^2}{2} + c\sqrt{\tfrac{c^2}{4} + L}
\end{aligned}
$$
이다.

**(1).** $u' = \gamma^{-1}u$라 하면 모든 $t$에서 $y_t\langle u', x_t \rangle \ge 1$이므로 선형 분류기와 마진의 (6)에 의해 $u'$에 대한 힌지 손실의 합은 $0$이다. $c = R\lVert u' \rVert = \tfrac{R}{\gamma}$이고, (2)에 $L = 0$을 넣으면 $M \le \tfrac{c^2}{2} + c \cdot \tfrac{c}{2} = c^2 = \tfrac{R^2}{\gamma^2}$이다.

**(3).** 선형 분류기와 마진의 (2)에 의해 $\gamma > 0$이고, $u = \lVert w \rVert^{-1}w$는 모든 $i$에서 $b_i\langle u, a_i \rangle \ge \gamma$를 만족한다. 길이 $nN$인 목록에 나오는 점은 모두 $a_i$ 가운데 하나이므로 (1)을 $R = \rho$로 쓸 수 있고, 실수 횟수는 $\rho^2/\gamma^2$ 이하이다. [[floor-function|바닥 함수]]의 (1)에 의해 이것은 $N$보다 작다. $N$회의 모든 회에서 한 번 이상 틀렸다면 실수 횟수가 $N$ 이상일 것이므로, 한 번도 틀리지 않은 회가 있다. 그 회를 시작할 때의 벡터를 $v$라 하자. 그 회 동안 벡터는 $v$ 그대로이고 모든 $i$에서 $b_i\langle v, a_i \rangle > 0$이다. 곧 $v$가 목록을 분리한다. 다음 회에서도 $v$는 어느 점에서도 틀리지 않으므로 벡터는 계속 $v$이다.
:::

## 예시와 반례

:::example[두 번 틀리고 멈추는 목록]
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 주고, 목록 $((1, 2), 1)$, $((2, 0), 1)$, $((-1, 1), -1)$을 되풀이해 읽읍시다. $w_1 = (0, 0)$은 첫 점에서 틀리므로 $w_2 = (1, 2)$입니다. 둘째 점에서는 $\langle (1, 2), (2, 0) \rangle = 2 > 0$이라 그대로이고, 셋째 점에서는 $-\langle (1, 2), (-1, 1) \rangle = -1 \le 0$이라 틀려서 $w_4 = (1, 2) - (-1, 1) = (2, 1)$이 됩니다. 둘째 회에서는 세 값이 $4$, $4$, $1$이라 틀리지 않습니다. 실수는 모두 $2$번입니다. $u = (1, 0)$의 마진은 $1$이고 가장 긴 점의 노름의 제곱은 $5$이므로 (1)의 한계는 $5$입니다.
:::

:::example[한계와 꼭 같은 횟수]
$V = \mathbb{R}^T$이고 $x_t = e_t$([[standard-basis|표준기저]]), $y_t = 1$이라 합시다. $w_t = e_1 + \cdots + e_{t-1}$이므로 $\langle w_t, x_t \rangle = 0$이고, 매번 틀려서 $M = T$입니다. $u = \tfrac{1}{\sqrt{T}}(1, \dots, 1)$은 $\lVert u \rVert = 1$이고 모든 $t$에서 $\langle u, x_t \rangle = \tfrac{1}{\sqrt{T}}$이므로, $R = 1$과 $\gamma = \tfrac{1}{\sqrt{T}}$을 넣은 (1)의 한계도 $T$입니다. (1)의 상수는 줄일 수 없습니다.
:::

:::counterexample[찾은 벡터의 마진]
첫 예에서 멈춘 벡터 $(2, 1)$의 마진은 $\tfrac{1}{\sqrt{5}} \approx 0.447$인데, $(1, 0)$의 마진은 $1$입니다. 퍼셉트론은 목록을 분리하는 벡터를 찾을 뿐이고, 마진이 큰 벡터를 고르지는 않습니다.
:::

:::counterexample[분리되지 않는 목록을 되풀이하면]
$\mathbb{R}$에서 $(1, 1)$, $(1, -1)$을 되풀이해 읽으면 $w$는 $0$에서 $1$로, 다시 $0$으로 오가며 회마다 두 번 틀립니다. 끝내 멈추지 않습니다. 어떤 실수 $u$에서도 $\operatorname{hinge}(u) + \operatorname{hinge}(-u) \ge 2$이므로 $k$회 뒤의 $L$은 $2k$ 이상이고, 실수 횟수 $2k$는 (2)와 어긋나지 않습니다.
:::

:::remark[걸음의 길이]
틀릴 때 $y_tx_t$ 대신 $\eta y_tx_t$($\eta > 0$)를 더해도 틀리는 번호는 똑같습니다. $w_1 = 0_V$에서 시작하므로 모든 $w_t$가 $\eta$배가 될 뿐이고, 틀리는지는 부호로만 정해지기 때문입니다.
:::

## 확인 질문

:::check[(1)에서 $R = 0$일 수 있습니까?]
없습니다. $R = 0$이면 모든 $x_t$가 영벡터이고 $y_t\langle u, x_t \rangle = 0 < \gamma$입니다. 일반적으로 코시–슈바르츠 부등식에서 $\gamma \le R$이므로 (1)의 한계는 언제나 $1$ 이상이고, $w_1 = 0_V$가 첫 점에서 반드시 틀린다는 것과 맞습니다.
:::

:::check[(2)에 $u = 0_V$를 넣으면 무엇을 얻습니까?]
모든 $t$에서 힌지 손실이 $1$이므로 $L = T$이고, 부등식은 $M \le T$입니다. 점이 $T$개이니 당연한 말입니다. 쓸모 있는 한계는 힌지 손실이 작으면서 노름도 크지 않은 $u$를 넣을 때 나옵니다.
:::
