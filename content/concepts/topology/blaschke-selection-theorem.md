---
title: 콤팩트 집합에 대한 블라슈케의 선택 정리
title_en: Blaschke Selection Theorem for Compact Sets
aliases: [블라슈케의 선택 정리, 블라슈케 선택 정리, 콤팩트 집합열의 수렴하는 부분수열, Blaschke selection theorem]
kind: theorem
field: topology
msc: ["54B20", "52A20", "54D30"]
level: undergrad
summary: 한 상자 안에 든 공집합이 아닌 콤팩트 집합의 수열은 하우스도르프 거리로 수렴하는 부분수열을 갖는다. 격자의 칸 가운데 집합과 만나는 것들의 모양을 단계마다 고정하는 방법으로 증명한다.
requires: [hausdorff-distance, sequence-in-a-space, euclidean-metric-on-rn, floor-function, maximum-of-finite-set, recursion-theorem, geometric-sequence-limit, completeness-of-hausdorff-distance, heine-borel-in-rn, compact-metric-closed-and-bounded, distance-to-a-set]
proof: full
sources:
  - ref: barnsley-vince-chaos-game
    loc: "Theorem 1 (ii) (p.5)"
    checked: original
    note: "Theorem 1 (ii)는 거리공간이 콤팩트이면 그 공집합이 아닌 콤팩트 부분집합 전체도 하우스도르프 거리로 콤팩트라는 것이고, 증명은 다른 문헌에 맡긴다. 이 항목은 ℝⁿ 의 상자 안의 집합열이 수렴하는 부분수열을 갖는다는 꼴로 진술하고, 증명은 이 사이트의 도구로 썼다. 출처는 선택 정리라는 이름을 쓰지 않는다."
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "9.3절, Theorem 9.2 (c) (p.38)"
    checked: original
    note: "Theorem 9.2 (c)는 콤팩트 거리공간의 공집합이 아닌 콤팩트 집합 전체가 하우스도르프 거리로 콤팩트라는 것이고, 증명은 다른 책들에 맡긴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathscr{K}(X)$와 $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]]의 것이고, 부분수열은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 것이다. $n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]] $d$를 준다. 실수 $R > 0$에 대하여
$$
F = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서 } \lvert x_i \rvert \le R\}
$$
이라 하자.

$(K_j)$가 $\mathscr{K}(\mathbb{R}^n)$의 수열이고 모든 자연수 $j$에서 $K_j \subseteq F$이면, $(K_j)$의 부분수열 가운데 $\operatorname{hdist}$로 어떤 $L \in \mathscr{K}(\mathbb{R}^n)$에 수렴하는 것이 있다. 이때 $L \subseteq F$이다.
:::

:::english
$\mathscr{K}(X)$ and $\operatorname{hdist}$ are as in the entry on the Hausdorff distance, and subsequences are as in the entry on sequences in topological spaces. Let $n$ be a natural number and give $\mathbb{R}^n$ the Euclidean metric $d$. For a real number $R > 0$ let
$$
F = \{x \in \mathbb{R}^n : \lvert x_i \rvert \le R \text{ for every } i\}.
$$

If $(K_j)$ is a sequence in $\mathscr{K}(\mathbb{R}^n)$ and $K_j \subseteq F$ for every natural number $j$, then some subsequence of $(K_j)$ converges for $\operatorname{hdist}$ to some $L \in \mathscr{K}(\mathbb{R}^n)$. In this case $L \subseteq F$.
:::

## 직관

유계인 점의 수열에는 수렴하는 부분수열이 있습니다. 이 정리는 점 대신 집합을 놓아도 그렇다고 말합니다.

화면에 그림을 띄운다고 생각해 봅시다. 화소가 유한 개이므로, 화소마다 칠하거나 칠하지 않는 방법도 유한 가지입니다. 집합 $K_j$를 "$K_j$와 만나는 화소를 모두 칠한 그림"으로 바꾸면, 무한히 많은 $K_j$ 가운데 무한히 많은 것이 똑같은 그림을 냅니다. 같은 그림을 내는 두 집합은 화소 하나의 크기 안에서 서로 가깝습니다. 화소를 반으로 줄여 가며 이 일을 되풀이하면, 점점 더 정밀한 화면에서도 서로 구별되지 않는 부분수열을 얻습니다. 그런 수열은 코시 수열이고, $\mathbb{R}^n$에서는 콤팩트 집합의 코시 수열이 수렴합니다.

화소가 유한 개라는 것이 핵심이고, 이것은 모든 집합이 한 상자 안에 있다는 가정에서 나옵니다.

## 증명

:::idea
단계 $k$마다 한 변이 $2^{-k}$인 격자의 칸 가운데 $K_j$와 만나는 것들의 집합을 본다. 가능한 집합이 유한 개이므로, 첫 $k$단계의 모양이 모두 같은 $j$가 무한히 많게 모양을 하나씩 정할 수 있다. 정할 때는 언제나 가장 작은 번호를 쓰므로 고르는 일이 없다.
:::

:::hint
$K_i$와 $K_j$가 한 변이 $2^{-k}$인 칸들 가운데 똑같은 칸들과 만나면 $\operatorname{hdist}(K_i, K_j)$는 얼마 이하인가?
:::

:::hint
$k$단계까지의 모양이 같은 $j$가 무한히 많다. 그 가운데서 $k + 1$단계의 모양도 같은 $j$가 무한히 많게 하려면 어떤 모양을 정해야 하는가?
:::

:::proof
**격자의 칸.** $k$가 자연수이고 $a = (a_1, \dots, a_n)$이 정수의 열일 때
$$
\begin{aligned}
&Q_k(a) = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서} \\
&\quad 2^{-k} a_i \le x_i \le 2^{-k}(a_i + 1)\}
\end{aligned}
$$
로 둔다. $x \in \mathbb{R}^n$이면 $a_i = \lfloor 2^k x_i \rfloor$로 정한 $a$에서 $x \in Q_k(a)$이다([[floor-function|바닥 함수]]의 (1)). $x, y \in Q_k(a)$이면 모든 $i$에서 $\lvert x_i - y_i \rvert \le 2^{-k}$이므로 [[euclidean-metric-on-rn]]의 (3)의 (iii)에 의해 $d(x, y) \le n 2^{-k}$이다. $Q_k(a) \cap F \ne \emptyset$이면 모든 $i$에서 $\lvert a_i \rvert \le 2^k R + 1$이므로, 그런 $a$ 전체의 집합 $G_k$는 유한집합이다.

자연수 $j$에 대하여 $T_k(j) = \{a \in G_k : Q_k(a) \cap K_j \ne \emptyset\}$으로 둔다. $T_k(j)$는 유한집합 $G_k$의 부분집합이므로, $j$가 변할 때 $T_k(j)$가 될 수 있는 것은 유한 개뿐이다. $K_j \subseteq F$이므로 $K_j$의 모든 점은 $a \in T_k(j)$인 어떤 $Q_k(a)$에 든다. $T_k(i) = T_k(j)$이면, $K_i$의 점 $x$가 드는 칸 $Q_k(a)$가 $K_j$의 점 $y$도 담고 $d(x, y) \le n 2^{-k}$이다. $i$와 $j$를 바꾸어도 그러므로 [[hausdorff-distance]]의 (1)에 의해
$$
\operatorname{hdist}(K_i, K_j) \le n 2^{-k}
$$
이다.

**모양을 하나씩 정하기.** 자연수 $k$와 $j$에 대하여 $P_k(j) = (T_1(j), \dots, T_k(j))$로 둔다. $k$를 정하면 $P_k(j)$가 될 수 있는 것은 유한 개이다. $P$가 그런 열일 때, $P_k(j) = P$인 자연수 $j$가 무한히 많으면 $P$를 끈질긴 열이라 하자.

첫째, 길이 $1$인 끈질긴 열이 있다. 없다면 유한 개의 값마다 그 값을 갖는 $j$가 유한 개이므로, 값마다 그런 $j$의 최댓값을 잡고 다시 그 최댓값들의 최댓값을 잡으면([[maximum-of-finite-set|유한집합의 최댓값]]의 (1)) 그보다 큰 자연수 $j$에서는 $P_1(j)$의 값이 없게 되어 모순이다. 둘째, $P$가 길이 $k$인 끈질긴 열이면 $P$의 끝에 항 하나를 붙인 길이 $k + 1$인 끈질긴 열이 있다. $P_k(j) = P$인 $j$는 끝없이 큰 것이 있고 이런 $j$에서 $T_{k+1}(j)$의 값은 유한 개이므로, 같은 까닭으로 그 값들 가운데 무한히 많은 $j$가 갖는 것이 있기 때문이다.

$P^{(1)}$을, $P_1(j)$가 끈질긴 가장 작은 $j$에 대한 $P_1(j)$로 정한다. $P^{(k)}$가 길이 $k$인 끈질긴 열로 정해지면, $P_k(j) = P^{(k)}$이고 $P_{k+1}(j)$가 끈질긴 가장 작은 $j$에 대한 $P_{k+1}(j)$를 $P^{(k+1)}$로 정한다. 둘째 사실에 의해 그런 $j$가 있다. [[recursion-theorem|재귀 정리]]에 의해 끈질긴 열의 수열 $(P^{(k)})$가 정해지고, $k \le l$이면 $P^{(k)}$는 $P^{(l)}$의 처음 $k$항이다.

**부분수열.** $j_1$을 $P_1(j) = P^{(1)}$인 가장 작은 자연수 $j$라 하고, $j_{k+1}$을 $P_{k+1}(j) = P^{(k+1)}$이고 $j > j_k$인 가장 작은 자연수 $j$라 하자. $P^{(k+1)}$이 끈질기므로 그런 $j$가 있고, 다시 재귀 정리에 의해 첨자열 $(j_k)$가 정해진다. $k \le l$이면 $P_l(j_l) = P^{(l)}$이므로 $T_k(j_l) = T_k(j_k)$이고
$$
\operatorname{hdist}(K_{j_k}, K_{j_l}) \le n 2^{-k}
$$
이다. 자연수 $l$, $l'$이 $k$ 이상이면 $\operatorname{hdist}(K_{j_l}, K_{j_{l'}}) \le 2n 2^{-k}$이고 $2^{-k}$은 $0$으로 수렴하므로([[geometric-sequence-limit]]의 (1)) 부분수열 $(K_{j_k})$는 코시 수열이다. [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (3)에 의해 이 부분수열은 어떤 $L \in \mathscr{K}(\mathbb{R}^n)$로 수렴한다.

**$L \subseteq F$.** $x \in L$이라 하자. 모든 $k$에서 $K_{j_k} \subseteq F$이므로 $\operatorname{dist}(x, F) \le \operatorname{dist}(x, K_{j_k}) \le \operatorname{hdist}(L, K_{j_k})$이고, 오른쪽은 $0$으로 수렴하므로 $\operatorname{dist}(x, F) = 0$이다. $F$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (1)에 의해 콤팩트이고 따라서 닫힌집합이므로([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합에 관한 정리]]의 (3)) [[distance-to-a-set]]의 (5)에 의해 $x \in F$이다.
:::

## 예시와 반례

:::example[번갈아 나오는 두 집합]
$\mathbb{R}$에서 $j$가 홀수이면 $K_j = [0, 1]$, 짝수이면 $K_j = \left\{0, \frac1j\right\}$이라 합시다. 모두 $[-1, 1]$ 안에 있습니다. 홀수 번째만 모으면 $[0, 1]$로 수렴하고, 짝수 번째만 모으면 $\{0\}$으로 수렴합니다. 수열 전체는 수렴하지 않고, 부분수열을 어떻게 잡느냐에 따라 극한도 다릅니다.
:::

:::example[기울어지는 선분들]
$\mathbb{R}^2$에서 원점과 점 $(\cos j, \sin j)$를 잇는 선분을 $K_j$라 합시다. $R = 1$로 가정을 만족하므로 수렴하는 부분수열이 있습니다. 선분의 끝점 $(\cos j, \sin j)$들이 수렴하게 부분수열을 잡으면 선분들도 극한 점과 원점을 잇는 선분으로 수렴합니다. 같은 비율로 나눈 점끼리의 거리가 끝점 사이의 거리 이하이기 때문입니다.
:::

:::counterexample[한 상자 안에 들지 않는 수열]
$\mathbb{R}$에서 $K_j = \{j\}$이면 $i \ne j$일 때 $\operatorname{hdist}(K_i, K_j) = \lvert i - j \rvert \ge 1$입니다. 어떤 부분수열도 코시 수열이 아니므로 수렴하지 않습니다. 집합 하나하나는 유계이지만 모두를 담는 상자가 없습니다.
:::

## 확인 질문

:::check[구간의 수열이라면]
모든 $K_j$가 닫힌구간 $[a_j, b_j]$이고 $-R \le a_j \le b_j \le R$이면, 이 정리를 쓰지 않고 수렴하는 부분수열을 찾는 방법이 있을까요?

---

두 끝점의 수열을 $\mathbb{R}^2$의 수열 $(a_j, b_j)$로 보면 유계이므로 수렴하는 부분수열이 있습니다. 극한을 $(a, b)$라 하면 $a \le b$이고, $\operatorname{hdist}([a_j, b_j], [a, b])$는 $\lvert a_j - a \rvert$와 $\lvert b_j - b \rvert$ 가운데 큰 것이므로 부분수열이 $[a, b]$로 수렴합니다. $a = b$이면 극한은 한 점입니다.
:::

:::check[같은 칸들과 만나는 두 집합]
$n = 1$, $k = 1$이고 $K_1 = \left\{0, \frac12\right\}$, $K_2 = \left[0, \frac12\right]$입니다. $T_1(1) = T_1(2)$일까요? 두 집합의 하우스도르프 거리는 얼마일까요?

---

칸은 $\left[\frac{a}{2}, \frac{a + 1}{2}\right]$입니다. 두 집합 모두 $a = -1$, $0$, $1$인 칸과 만나고 다른 칸과는 만나지 않으므로 같습니다. 하우스도르프 거리는 $\frac14$이고, 증명의 어림 $n 2^{-k} = \frac12$ 이하입니다.
:::
