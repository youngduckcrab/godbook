---
title: 긴 직사각형을 건너는 확률
title_en: Crossing Probabilities of Long Rectangles
aliases: [러소-시모어-웰시 정리, 긴 직사각형 건너기, Russo-Seymour-Welsh theorem, RSW, box-crossing property]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 변이 열릴 확률이 1/2 이면, 가로와 세로의 비가 정해진 직사각형을 긴 쪽으로 건널 확률은 크기와 관계없는 양수 이상이다. 가장 왼쪽의 열린 건너기를 거울에 비추고 해리스 부등식으로 길을 이어 증명한다.
requires: [leftmost-open-crossing, rectangle-crossing-duality, self-dual-crossing-probability, harris-inequality, bernoulli-percolation, sum-over-a-finite-set, power-of-a-real-number, mathematical-induction, bounds-for-critical-probability]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "4절, Lemma 6 과 Corollary 7, p.7–8"
    checked: original
    note: "(1)이 Lemma 6 이고, 거울에 비춘 경로를 쓰는 증명의 뼈대도 같다. 출처는 경로가 만난다는 것과 왼쪽·오른쪽을 그림으로 읽고, 여기서는 앞 항목의 칸의 집합으로 적는다. (2)의 p = 1/2 인 경우는 Corollary 7 의 증명 안의 부등식이다. Corollary 7 은 가로가 2ρn, 세로가 2n 인 직사각형에서 ρ 에만 달린 양의 하한이 있다고 적고 값을 적지 않는다. (3)은 그 하한을 가로가 (2^k + 1)n 일 때 계산한 것이다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "5.1.1절, Theorem 5.3, p.51, Proposition 5.4, p.52"
    checked: original
    note: "출처는 무작위 덩어리 모형의 임계점에서, 정사각형을 건널 확률로 가로가 세로의 두 배인 직사각형을 건널 확률의 하한을 얻고 이것을 늘인다. 가장 아래쪽과 가장 위쪽의 건너기를 비추어 쓰는 다른 증명이다. 이런 정리를 루소–시모어–웰시 꼴의 정리라 부른다고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$R(a, b)$, $\mathrm{LR}(a, b)$, $\mathrm{TB}(a, b)$, 가로 건너기와 세로 건너기는 [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 것이고, $P_p$와 $A$ 안의 열린 경로는 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $0 \le p \le 1$이고 $m$, $n$은 $m \ge n$인 자연수이다. $h_p(a, b) = P_p(\mathrm{LR}(a, b))$로 쓴다.

1. (정사각형의 건너기에서 오른쪽 끝까지) $R(n, n)$의 세로 건너기 $P$가 있고 $P$의 어떤 점이 $R(m, 2n)$ 안에서 첫째 좌표가 $m$인 점과 이어진다는 사건을 $\mathcal{X}$라 하면
   $$
   P_p(\mathcal{X}) \ge \frac{1}{2}\, h_p(m, 2n)\, h_p(n, n)
   $$
   이다.
2. (늘이기) 다음이 성립한다.
   $$
   \begin{aligned}
   &h_p(2m - n, 2n) \\
   &\quad \ge \frac{1}{4}\, h_p(m, 2n)^2\, h_p(n, n)^3
   \end{aligned}
   $$
   특히 $h_{1/2}(2m - n, 2n) \ge \dfrac{1}{32}\, h_{1/2}(m, 2n)^2$이다.
3. (크기와 관계없는 하한) $0$ 이상인 모든 정수 $k$와 모든 자연수 $n$에서
   $$
   h_{1/2}\bigl((2^k + 1)n,\ 2n\bigr) \ge 2^{-(6 \cdot 2^k - 5)}
   $$
   이다. 특히 $h_{1/2}(3n, 2n) \ge 2^{-7}$이고 $h_{1/2}(9n, 2n) \ge 2^{-43}$이다.
:::

:::english
$R(a, b)$, $\mathrm{LR}(a, b)$, $\mathrm{TB}(a, b)$, left–right crossings and bottom–top crossings are those of the entry on duality for rectangle crossings; $P_p$ and open paths in $A$ are those of the entry on Bernoulli percolation. Here $0 \le p \le 1$ and $m$, $n$ are natural numbers with $m \ge n$. Write $h_p(a, b) = P_p(\mathrm{LR}(a, b))$.

1. (From a crossing of the square to the right end) Let $\mathcal{X}$ be the event that there is a bottom–top crossing $P$ of $R(n, n)$ and some point of $P$ is connected in $R(m, 2n)$ to a point with first coordinate $m$. Then
   $$
   P_p(\mathcal{X}) \ge \frac{1}{2}\, h_p(m, 2n)\, h_p(n, n).
   $$
2. (Lengthening) The following holds.
   $$
   \begin{aligned}
   &h_p(2m - n, 2n) \\
   &\quad \ge \frac{1}{4}\, h_p(m, 2n)^2\, h_p(n, n)^3
   \end{aligned}
   $$
   In particular $h_{1/2}(2m - n, 2n) \ge \dfrac{1}{32}\, h_{1/2}(m, 2n)^2$.
3. (A bound independent of the size) For every integer $k \ge 0$ and every natural number $n$,
   $$
   h_{1/2}\bigl((2^k + 1)n,\ 2n\bigr) \ge 2^{-(6 \cdot 2^k - 5)}.
   $$
   In particular $h_{1/2}(3n, 2n) \ge 2^{-7}$ and $h_{1/2}(9n, 2n) \ge 2^{-43}$.
:::

## 직관

정사각형을 건널 확률은 $p = \frac{1}{2}$에서 반 이상이라는 것을 압니다. 두 배 긴 직사각형은 어떨까요. 정사각형 둘을 나란히 놓고 각각 건너는 것만으로는 모자랍니다. 왼쪽 정사각형을 건넌 길의 끝과 오른쪽 정사각형을 건너는 길의 시작이 높이가 다를 수 있기 때문입니다.

이어 붙이는 방법은 세로 길을 다리로 쓰는 것입니다. 가운데 정사각형에 세로 길이 있으면 가로 길들은 모두 그 길에 걸립니다. 문제는 걸린 뒤에 오른쪽 끝까지 가는 길이 그 세로 길에서 출발하는가 하는 것입니다. 가장 왼쪽의 세로 길을 찾은 다음 그것을 위로 거울에 비추어 두 배 높이의 울타리를 만듭니다. 긴 직사각형을 건너는 길은 이 울타리를 지나야 합니다. 마지막으로 지나는 곳이 진짜 길일 확률과 거울 속의 길일 확률은 같으므로, 적어도 반은 진짜 길에서 출발합니다.

상수 $2^{-43}$은 아주 작습니다. 중요한 것은 값이 아니라 $n$과 관계없다는 점입니다. 크기가 다른 무한히 많은 곳에서 같은 확률의 시도를 되풀이할 수 있게 해 줍니다.

## 증명

:::idea
(1)은 [[leftmost-open-crossing|가장 왼쪽의 열린 건너기]]의 값마다 사건을 나누고, 그 값을 정하는 데 쓴 변과 그 오른쪽의 변이 겹치지 않는다는 것을 쓴다.
:::

:::hint
가장 왼쪽의 경로를 직선 $y = n$에 대하여 비춘 것을 이어 $R(n, 2n)$의 세로 경로를 만듭니다. $R(m, 2n)$의 가로 건너기가 이 경로의 점을 마지막으로 지난 뒤에는 어떤 변만 쓰는지 봅니다.
:::

:::hint
(2)는 $\mathcal{X}$, $\mathcal{X}$를 직선 $x = n/2$에 대하여 비춘 사건, $R(n, n)$의 가로 건너기를 [[harris-inequality|해리스 부등식]]으로 묶습니다.
:::

:::proof
**(1) 준비.** $S = R(n, n)$, $T = R(n, 2n)$, $R = R(m, 2n)$이라 하자. $S \subseteq T \subseteq R$이다. 칸, 벽, 세로 경로, $\mathcal{W}(A)$, $A_P$, $\mathcal{E}$는 가장 왼쪽의 열린 건너기의 것이고, $S$와 $T$에서 저마다 쓴다. $S$의 칸은 $T$의 칸 가운데 둘째 좌표가 $n$ 이하인 것이고, $S$의 벽은 $T$의 벽이다. $\rho(i, j) = (i, 2n - j)$라 하자. $\rho$는 $R$, $T$를 각각 자신으로 옮기고 이웃을 이웃으로 보낸다. $T$의 칸 $(i, j)$에는 $\hat{\rho}(i, j) = (i, 2n + 1 - j)$를 짝지으면, $\hat{\rho}$는 칸의 모서리 점을 $\rho$로 옮긴 것을 모서리 점으로 갖는 칸을 주고, 벽 $e$가 두 칸을 가르면 $\rho(e)$는 $\hat{\rho}$로 옮긴 두 칸을 가른다.

**(1) 비춘 경로.** $E_0$을, $\mathrm{TB}(n, n)$이 일어나고 $\mathcal{E} = E_0$인 배열이 있는 $S$의 칸의 집합이라 하자. 가장 왼쪽의 열린 건너기의 (4), (2)에 의해 $\mathcal{W}(E_0) = E(\Gamma)$이고 $A_\Gamma = E_0$인 $S$의 세로 경로 $\Gamma$가 있다. $\Gamma$의 점은 $E_0$만으로 정해진다. $\Gamma$의 끝점은 $y = n$ 위의 점 $(t, n)$이고 $\Gamma$의 다른 점의 둘째 좌표는 $n$보다 작다. 따라서 $\Gamma$ 뒤에 $\rho(\Gamma)$를 거꾸로 이으면 $T$의 세로 경로가 된다. 이것을 $\bar{\Gamma}$라 하고, $\bar{E} = E_0 \cup \hat{\rho}(E_0)$으로 두자. $T$에서 $A_{\bar{\Gamma}} = \bar{E}$이다. 실제로 $\bar{E}$는 첫째 좌표가 $0$인 칸을 모두 갖고 $n + 1$인 칸은 갖지 않는다. 둘째 좌표가 모두 $n$ 이하인 두 칸을 가르는 벽이 $\mathcal{W}(\bar{E})$에 드는 것은 $E(\Gamma)$에 드는 것과 같고, 모두 $n + 1$ 이상인 두 칸에서는 $\rho$로 옮겨 $\rho(\Gamma)$의 변인 것과 같다. 남은 벽 $\mathrm{h}_{i,n}$은 $(i, n)$과 $(i, n + 1) = \hat{\rho}(i, n)$을 가르므로 $\mathcal{W}(\bar{E})$에 들지 않고, 두 끝의 둘째 좌표가 모두 $n$이므로 $\bar{\Gamma}$의 변도 아니다. 그러므로 $\mathcal{W}(\bar{E}) = E(\bar{\Gamma})$이고, 가장 왼쪽의 열린 건너기의 (2)에 의해 $A_{\bar{\Gamma}} = \bar{E}$이다.

**(1) 마지막으로 지난 뒤.** $\bar{E}$의 칸을 적어도 하나 가르는 $T$의 벽 전체의 집합을 $B$라 하자. $w : \{0, \dots, l\} \to R$가 $R$의 가로 건너기라 하자. $w$를 첫째 좌표가 처음으로 $n$이 되는 점까지 따라가면 $T$ 안의 걸음이고, 가장 왼쪽의 열린 건너기의 (3)에 의해 $\bar{\Gamma}$의 점을 지난다. $w(k)$가 $\bar{\Gamma}$의 점인 가장 큰 $k$를 잡자. $i > k$이면 $w(i)$는 $\bar{\Gamma}$의 점이 아니다. 이런 점을, 첫째 좌표가 $n$보다 크거나 $T$에서 $\bar{\Gamma}$의 오른쪽에 있으면 *오른쪽 점*이라 하자. $w(i)$와 $w(i + 1)$($i > k$) 가운데 하나가 오른쪽 점이면 다른 것도 그렇다. 둘 다 $T$에 들면 가장 왼쪽의 열린 건너기의 (3)이고, 하나만 $T$에 들면 그 점의 첫째 좌표가 $n$이므로 (3)의 증명에서 본 대로 오른쪽에 있으며, 둘 다 $T$에 들지 않으면 모두 첫째 좌표가 $n$보다 크다. $k < l$이면 $w(l)$의 첫째 좌표는 $m \ge n$이므로 $w(l)$은 오른쪽 점이다. 따라서 $i > k$인 모든 $w(i)$가 오른쪽 점이다. $i \ge k$일 때 변 $\{w(i), w(i + 1)\}$은 오른쪽 점 $w(i + 1)$을 끝으로 갖는다. $T$의 벽이 가르는 두 칸은 벽의 두 끝을 모두 모서리 점으로 가지므로, 이 변이 $T$의 벽이면 그것이 가르는 두 칸은 모두 $\bar{E}$에 들지 않는다. 그러므로 $w$는 $k$ 뒤로 $B$의 변을 쓰지 않는다.

**(1) 확률.** $\Gamma$의 어떤 점에서 첫째 좌표가 $m$인 점으로 가는 $R$ 안의 열린 걸음으로서 $B$의 변을 쓰지 않는 것이 있다는 사건을 $\mathcal{G}$, $\rho(\Gamma)$의 어떤 점에서 시작하는 그런 걸음이 있다는 사건을 $\mathcal{G}'$이라 하자. 앞 문단에 의해 $\mathrm{LR}(m, 2n) \subseteq \mathcal{G} \cup \mathcal{G}'$이다. $\hat{\rho}(\bar{E}) = \bar{E}$이므로 $\rho$는 $B$를 $B$로 옮기고, 베르누이 스며들기의 (3)에 의해 $P_p(\mathcal{G}) = P_p(\mathcal{G}')$이다. 따라서 $P_p(\mathcal{G}) \ge \frac{1}{2} h_p(m, 2n)$이다.

"$\mathrm{TB}(n, n)$이 일어나고 $\mathcal{E} = E_0$"이라는 사건 $\mathcal{D}_{E_0}$은 가장 왼쪽의 열린 건너기의 (5)에 의해 $E_0$의 칸을 가르는 $S$의 벽, 곧 $B$에 드는 변으로 정해진다. $\mathcal{G}$는 $B$에 들지 않는 변으로 정해지므로 두 사건은 독립이다. 둘이 함께 일어나면 $\Gamma$의 변은 모두 열려 있고 $\Gamma$의 한 점이 $R$ 안에서 첫째 좌표가 $m$인 점과 이어지므로 $\mathcal{X}$가 일어난다. $\mathcal{D}_{E_0}$들은 쌍마다 서로소이고 합집합은 $\mathrm{TB}(n, n)$이므로
$$
\begin{aligned}
P_p(\mathcal{X}) &\ge \sum_{E_0} P_p(\mathcal{D}_{E_0} \cap \mathcal{G}) \\
&\ge \frac{1}{2} h_p(m, 2n) \sum_{E_0} P_p(\mathcal{D}_{E_0}) \\
&= \frac{1}{2} h_p(m, 2n)\, P_p(\mathrm{TB}(n, n))
\end{aligned}
$$
이다. $\mathcal{G}$는 $E_0$에 따라 다르지만 확률의 하한은 같다. $P_p(\mathrm{TB}(n, n)) = h_p(n, n)$이다.

**(2)** $\sigma(i, j) = (n - i, j)$라 하자. $\sigma$는 $S$를 $S$로, $R$을 $\{n - m, \dots, n\} \times \{0, \dots, 2n\}$으로 옮긴다. $\mathcal{X}$를 $\sigma$로 옮긴 사건 $\mathcal{X}'$은 "$S$의 세로 건너기 $P'$이 있고 $P'$의 어떤 점이 $\sigma(R)$ 안에서 첫째 좌표가 $n - m$인 점과 이어진다"이고 $P_p(\mathcal{X}') = P_p(\mathcal{X})$이다. $\mathcal{X}$, $\mathcal{X}'$, $\mathrm{LR}(n, n)$이 모두 일어난다고 하자. $S$의 가로 건너기 $Y$는 $P$와 $P'$에 저마다 들어 있는 열린 세로 경로의 점을 지난다(가장 왼쪽의 열린 건너기의 (3)). 그러므로 첫째 좌표가 $n - m$인 점에서 $P'$, $Y$, $P$를 차례로 거쳐 첫째 좌표가 $m$인 점까지 $\{n - m, \dots, m\} \times \{0, \dots, 2n\}$ 안에서 이어진다. 이 직사각형은 $R(2m - n, 2n)$을 옮긴 것이다. 세 사건은 증가사건이므로 해리스 부등식의 (2)와 (1)에 의해
$$
\begin{aligned}
&h_p(2m - n, 2n) \\
&\quad \ge P_p(\mathcal{X})^2\, h_p(n, n) \\
&\quad \ge \frac{1}{4}\, h_p(m, 2n)^2\, h_p(n, n)^3
\end{aligned}
$$
이다. $p = \frac{1}{2}$이면 [[self-dual-crossing-probability|자기쌍대인 직사각형과 임계 확률의 상한]]의 (2)에 의해 $h_{1/2}(n, n) \ge \frac{1}{2}$이므로 둘째 부등식이 나온다.

**(3)** $k$에 대한 귀납이다. $k = 0$이면 $h_{1/2}(2n, 2n) \ge \frac{1}{2} = 2^{-(6 - 5)}$이다. $k$에서 참이라 하고 $m = (2^k + 1)n$으로 두면 $m \ge n$이고 $2m - n = (2^{k+1} + 1)n$이다. (2)에 의해
$$
\begin{aligned}
&h_{1/2}\bigl((2^{k+1} + 1)n, 2n\bigr) \\
&\quad \ge 2^{-5} \cdot 2^{-2(6 \cdot 2^k - 5)} \\
&\quad = 2^{-(6 \cdot 2^{k+1} - 5)}
\end{aligned}
$$
이다. $k = 1$과 $k = 3$을 넣으면 마지막 두 부등식이다.
:::

## 예시와 반례

:::example[m = n = 1 에서 견주기]
$m = n = 1$, $p = \frac{1}{2}$이면 $h(1, 2) = 1 - \left(\frac{1}{2}\right)^3 = \frac{7}{8}$이고 $h(1, 1) = \frac{3}{4}$이므로 (1)의 오른쪽은 $\frac{21}{64}$, 약 $0.328$입니다. $\mathcal{X}$의 실제 확률은 배열을 모두 세어 보면 약 $0.703$입니다.
:::

:::example[늘이기를 되풀이하기]
세로를 $2n$으로 두고 가로를 $2n$, $3n$, $5n$, $9n$으로 늘리면 하한은 $2^{-1}$, $2^{-7}$, $2^{-19}$, $2^{-43}$이 됩니다. 한 번 늘일 때마다 지수가 두 배쯤 커집니다. 실제 확률은 이보다 훨씬 크지만, 어느 것도 $n$에 따라 $0$으로 가지 않는다는 결론에는 이 하한으로 충분합니다.
:::

:::counterexample[p 가 1/2 보다 작으면]
$p < \frac{1}{2}$에서는 (3)과 같은 하한이 언제나 있는 것은 아닙니다. $p = \frac{1}{4}$이면 $\mathrm{LR}(3n, 2n)$의 확률은 $(2n + 1)\,\theta_{2,3n}\bigl(\frac{1}{4}\bigr)$ 이하이고, [[bounds-for-critical-probability|임계 확률의 범위]]의 (1)에 의해 이것은 $n$이 커지면 $0$으로 갑니다. (1)과 (2)는 이때에도 맞지만 오른쪽도 함께 $0$으로 갑니다.
:::

## 확인 질문

:::check[(1)의 증명에서 왜 아무 세로 건너기가 아니라 가장 왼쪽의 것을 쓰나요?]
고른 경로를 알아내는 데 쓴 변이 그 뒤에 오른쪽으로 가는 데 쓸 변과 겹치지 않아야 두 사건이 독립입니다. 가장 왼쪽의 것은 그 경로와 왼쪽의 변만 보고 알 수 있어서 이 조건이 맞습니다.
:::

:::check[k = 2 일 때 (3)은 어떤 직사각형을 말하나요?]
가로 $5n$, 세로 $2n$이고 하한은 $2^{-(24 - 5)} = 2^{-19}$입니다. 건너기의 단조성에 의해 가로가 $4n$인 직사각형에서도 같은 하한이 성립합니다.
:::
