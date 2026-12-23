---
title: 폴리아 정리
title_en: Pólya's Theorem
aliases: [폴리아의 정리, 격자의 무작위 걷기의 되돌아옴, 폴리아의 귀환 정리, Polya's theorem, Pólya's random walk theorem, recurrence of lattice walks]
kind: theorem
field: probability
msc: ["60J10", "60G50", "31C20"]
level: undergrad
summary: d 차원 격자의 무작위 걷기는 d 가 1 이나 2 이면 되돌아오고 3 이상이면 되돌아오지 않는다. 3차원의 결과를 더 높은 차원으로 옮기는 데는 낮은 차원의 격자를 높은 차원의 격자 안에 넣는 비교를 쓴다. 변마다 전도도를 정해진 두 양수 사이에서 마음대로 바꾸어도 같은 결론이 성립한다는 것도 증명한다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, recurrent-network, renewal-equation-for-returns, escape-to-infinity, comparison-of-infinite-networks, flow-to-infinity, rayleigh-monotonicity, cut-bound-for-effective-resistance, half-line-and-tree-networks, lattice-walks-in-dimension-one-and-two, lattice-walk-in-dimension-three, harmonic-series-diverges, series-indexed-from-zero, injective-surjective-bijective, absolute-value]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.1 Random walks on lattices (p.64–65); 2.1.2 The question of recurrence (p.65); 2.1.3 Polya's original question (p.67), Exercise 2.1.1 (p.67); 2.1.4 Polya's Theorem: recurrence in the plane, transience in space, Exercise 2.1.2 (p.67); 2.1.9 Rayleigh: shorting shows recurrence in the plane, cutting shows transience in space (p.73–74); 2.2.9 But does NT3 fit in the three-dimensional lattice?, Exercise 2.2.6 (p.92); 2.4.3 Comparing two networks (p.102–103), Exercise 2.4.2, 2.4.3 (p.103); 2.1.7, Exercise 2.1.5 (p.72); 2.2.5 Trees are easy to analyze (p.80); 2.4.5 Comparing general graphs with lattice graphs (p.105–107), Exercise 2.4.6 (p.110); 2.4.7 (p.112–115)"
    checked: original
    note: "(1)은 p.67 의 Polya's Theorem 이다. 출처는 p.65 에서 출발점으로 돌아올 것이 확실하면 recurrent, 돌아오지 않을 확률이 양수이면 transient 라고 정의한다. p.67 은 폴리아의 원래 정의가 격자의 모든 점을 확률 1 로 지난다는 것이었다고 적고 두 정의가 같다고 설명하며, 엄밀한 논증은 Exercise 2.1.1 로 둔다. (2)의 (i)의 첫 부분이 이것에 해당한다. 확인 질문의 두 사람의 문제는 Exercise 2.1.2(p.67)의 것이다. 4차원 이상은 Exercise 2.2.6(p.92)이 묻는다. (3)은 p.102–103 의 정리와 따름정리를 격자에 쓴 것이다. Exercise 2.4.2(p.103)는 2차원 격자의 변마다 동전을 던져 1옴이나 2옴의 저항을 놓은 회로망이 recurrent 임을 보이라 하고, Exercise 2.4.3 은 3차원에서 같은 것을 묻는다. 반례 '이웃의 수로 하는 판정'의 나무는 p.80 의, 점마다 이웃이 셋이고 무한까지의 저항이 2/3 인 나무이다. p.107 은 점마다 이웃이 셋인 육각형 그래프가 recurrent 라고 적는다. 예 '두께가 있는 판'은 p.106 의 Corollary(평면에 알맞게 그릴 수 있는 그래프는 recurrent)와 같은 쪽의 결론이고, Exercise 2.4.6(p.110)은 3차원에는 그렇게 그릴 수 있지만 2차원에는 그릴 수 없으면서 recurrent 인 그래프를 찾게 한다. 예 '팔분공간의 격자'는 p.112–115 의 흐름이 첫 팔분공간 안에서만 흐른다는 것을 쓴다. 반례 '상수로 눌리지 않는 전도도'와 닮은 회로망이 Exercise 2.1.5(p.72)에 있다. 그것은 저항이 모든 정수 n 에서 1/2^n 이라 왼쪽으로는 전도도가 줄어든다."
  - ref: novak-polya-random-walk-theorem
    loc: "1 Introduction, Theorem 1 (p.1); 3–5절 (p.3–7)"
    checked: original
    note: "Theorem 1 이 (1)과 같은 진술이다. 출처는 같은 경로의 개수를 지수 생성함수와 베셀 함수로 어림해 증명하고, 이 항목은 그 증명을 쓰지 않는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1절 Random Walks in Euclidean Space, Example 12.1 (Eventual Return in R^1) (p.475–476), Example 12.2 (Eventual Return in R^m) (p.476–478), Exercise 15 (p.486)"
    checked: original
    note: "1, 2, 3 차원의 결과를 원점에 있을 확률의 급수로 다룬다. p.475 의 각주 표시가 붙은 문장은 이 두 예의 결과가 폴리아의 것이라고 적고 1921년 논문을 든다. 연습문제 15 는 3차원의 결과에서 4차원 이상을 얻는 문제로, 힌트는 처음 세 좌표만 보라는 것이다. 이 항목은 4차원 이상에서 처음 세 좌표의 격자를 부분회로망으로 쓴다."
  - ref: kochetkov-polya-theorem
    loc: "1. Introduction, Polya's theorem on random walk (p.1); 3. The two-dimensional case (p.2–3)"
    checked: original
    note: "출처는 2차원에서 돌아올 확률이 1 이라는 것을 닫힌 걷기의 개수 C(2n, n)² 과 생성함수로 증명한다. (1)의 d = 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$d$는 자연수이고, $d$차원 격자 $(\mathbb{Z}^d, c)$와 $\|x\|_1$은 [[examples-of-networks|회로망의 예]]의 것이다. 되돌아오는 회로망, 되돌아오지 않는 회로망, $F(o)$, $\operatorname{hit}(x, o)$는 [[recurrent-network|되돌아오는 회로망]]의 것이고, $p_n(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 다음이 성립한다.

1. (**폴리아 정리**, Pólya's theorem) $d \le 2$이면 $\mathbb{Z}^d$는 되돌아오는 회로망이고, $d \ge 3$이면 $\mathbb{Z}^d$는 되돌아오지 않는 회로망이다.
2. (확률로 적은 꼴) 확률은 모두 유한한 시각까지의 경로 공간에서 잰 것이고, $F$와 $\operatorname{hit}$는 그 극한이다.
   - (i) $d \le 2$이면 모든 $x, y \in \mathbb{Z}^d$에서 $\operatorname{hit}(x, y) = 1$이고 $F(x) = 1$이다. 곧 $x$에서 출발한 걷기가 $N$걸음 안에 $y$에 닿을 확률은 $N$이 커질 때 $1$로 수렴한다. $n$에서의 값이 $p_n(x, y)$인 급수는 발산한다.
   - (ii) $d \ge 3$이면 모든 $x \in \mathbb{Z}^d$에서
     $$
     F(x) \le 1 - \frac{2}{3d} < 1
     $$
     이고
     $$
     \sum_{n=0}^{\infty} p_n(x, x) \le \frac{3d}{2}
     $$
     이다. 또 $\operatorname{hit}(y, x) < 1$인 $x$의 이웃 $y$가 있고, 모든 $x, y \in \mathbb{Z}^d$에서 $n$에서의 값이 $p_n(x, y)$인 급수가 수렴한다.
3. (전도도를 바꾸어도 같다) $0 < \alpha \le \beta$이고 $(\mathbb{Z}^d, b)$가 회로망이며, $\|y - x\|_1 = 1$이면 $\alpha \le b(x, y) \le \beta$이고 $\|y - x\|_1 \ge 2$이면 $b(x, y) = 0$이라 하자. 고리의 전도도 $b(x, x)$에는 조건이 없다. 그러면 $(\mathbb{Z}^d, b)$는 연결 회로망이고, $d \le 2$이면 되돌아오는 회로망, $d \ge 3$이면 되돌아오지 않는 회로망이다.
:::

:::english
Let $d$ be a natural number; the $d$-dimensional lattice $(\mathbb{Z}^d, c)$ and $\|x\|_1$ are those of the entry on examples of networks. Recurrent networks, transient networks, $F(o)$ and $\operatorname{hit}(x, o)$ are those of the entry on recurrent networks, and $p_n(x, y)$ is that of the entry on walks and path spaces on a network. Series are those of the entry on sums of sequences indexed from $0$. The following hold.

1. (**Pólya's theorem**) If $d \le 2$, then $\mathbb{Z}^d$ is a recurrent network; if $d \ge 3$, then $\mathbb{Z}^d$ is a transient network.
2. (In terms of probabilities) All probabilities are taken in the path spaces up to a finite time, and $F$ and $\operatorname{hit}$ are limits of them.
   - (i) If $d \le 2$, then $\operatorname{hit}(x, y) = 1$ and $F(x) = 1$ for all $x, y \in \mathbb{Z}^d$. That is, the probability that the walk started at $x$ reaches $y$ within $N$ steps converges to $1$ as $N$ grows. The series whose value at $n$ is $p_n(x, y)$ diverges.
   - (ii) If $d \ge 3$, then for every $x \in \mathbb{Z}^d$
     $$
     F(x) \le 1 - \frac{2}{3d} < 1
     $$
     and
     $$
     \sum_{n=0}^{\infty} p_n(x, x) \le \frac{3d}{2}.
     $$
     Moreover $x$ has a neighbour $y$ with $\operatorname{hit}(y, x) < 1$, and for all $x, y \in \mathbb{Z}^d$ the series whose value at $n$ is $p_n(x, y)$ converges.
3. (Changing the conductances) Let $0 < \alpha \le \beta$ and let $(\mathbb{Z}^d, b)$ be a network such that $\alpha \le b(x, y) \le \beta$ if $\|y - x\|_1 = 1$ and $b(x, y) = 0$ if $\|y - x\|_1 \ge 2$. There is no condition on the conductances $b(x, x)$ of loops. Then $(\mathbb{Z}^d, b)$ is a connected network, and it is recurrent if $d \le 2$ and transient if $d \ge 3$.
:::

## 직관

원점에서 $k$걸음쯤 떨어진 곳에서 바깥으로 나가는 변의 개수는 $k^{d-1}$에 비례하는 크기입니다. 한 층을 건너는 저항이 $\frac{1}{k^{d-1}}$ 정도라면 무한까지의 저항은 이 수들의 합과 비슷합니다. 합은 $d = 1$이면 $1 + 1 + \cdots$, $d = 2$이면 조화급수라 끝없이 커지고, $d = 3$이면 $\sum \frac{1}{k^2}$처럼 유계입니다. 되돌아오는지가 바뀌는 자리가 $2$와 $3$ 사이인 까닭입니다.

이 어림을 그대로 증명으로 쓸 수는 없습니다. 층마다 나가는 변의 개수는 저항을 아래에서만 누르기 때문입니다. $d = 2$에서는 아래에서 누르는 것으로 충분하고, $d = 3$에서는 흐름을 만들어 위에서 눌렀습니다. $4$차원 이상은 새로 계산할 필요가 없습니다. 높은 차원의 격자는 $3$차원 격자를 품고 있고, 되돌아오지 않는 회로망에 점과 변을 더해도 되돌아오게 되지는 않습니다.

(3)은 결론이 격자의 고른 모양에 기대지 않는다는 뜻입니다. 변마다 저항이 $1$과 $2$ 사이에서 아무렇게나 다르면 대칭은 모두 없어지고 확률을 식으로 적을 길도 없지만, 되돌아오는지는 그대로입니다.

## 증명

:::idea
$1$, $2$, $3$차원은 앞의 두 항목에서 보였다. $d \ge 4$이면 $\mathbb{Z}^3$을 처음 세 좌표로 $\mathbb{Z}^d$ 안에 넣고 유효 전도도를 견준다.
:::

:::hint
$\mathbb{Z}^3$의 점에 $0$인 좌표를 $d - 3$개 덧붙여 봅니다. 두 점의 거리 $\|y - x\|_1$은 어떻게 됩니까?
:::

:::hint
[[comparison-of-infinite-networks|무한 회로망의 비교]]의 (1)을 쓰면 $\operatorname{Ceff}_\infty$의 아래 어림이 $\mathbb{Z}^3$에서 $\mathbb{Z}^d$로 그대로 옮겨집니다.
:::

:::proof
$\operatorname{Ceff}_\infty$는 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 것이다. $\mathbb{Z}^d$에서의 값을 $\operatorname{Ceff}^{(d)}_\infty$로 쓴다.

**(1)의 증명.** $d \le 2$이면 [[lattice-walks-in-dimension-one-and-two|1차원과 2차원 격자의 걷기]]의 (1)의 (ii)와 (2)이다. $d \ge 3$이라 하자. $x \in \mathbb{Z}^3$에 대하여 $i \le 3$이면 $\varphi(x)(i) = x(i)$, $4 \le i \le d$이면 $\varphi(x)(i) = 0$으로 두어 $\varphi : \mathbb{Z}^3 \to \mathbb{Z}^d$를 정한다. $\varphi$는 단사이고 $\|\varphi(y) - \varphi(x)\|_1 = \|y - x\|_1$이므로 $\varphi(x)$와 $\varphi(y)$ 사이의 전도도는 $x$와 $y$ 사이의 전도도와 같다. $\varphi(0) = 0$이다. 무한 회로망의 비교의 (1)을 $\kappa = 1$로 쓰고 [[lattice-walk-in-dimension-three|3차원 격자의 걷기]]의 (3)을 쓰면
$$
\begin{aligned}
\operatorname{Ceff}^{(d)}_\infty(0) &\ge \operatorname{Ceff}^{(3)}_\infty(0) \\
&\ge \frac{4}{3}
\end{aligned}
$$
이다. 무한으로 벗어날 확률과 유효 전도도의 (3)의 (iii)에 의해 $\mathbb{Z}^d$는 되돌아오지 않는 회로망이다.

**(2)의 증명.** (i) $F(x) = 1$은 되돌아오는 회로망의 정의이고, $\operatorname{hit}(x, y) = 1$은 같은 항목의 (3)이다. 급수는 [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)의 (ii)이다.

(ii) 회로망의 예의 (3)의 (i)에 의해 $c_0 = 2d$이다. 무한으로 벗어날 확률과 유효 전도도의 (3)의 (ii)에 의해
$$
\begin{aligned}
1 - F(0) &= \frac{\operatorname{Ceff}^{(d)}_\infty(0)}{2d} \\
&\ge \frac{4}{3} \cdot \frac{1}{2d} = \frac{2}{3d}
\end{aligned}
$$
이고, 갱신 등식의 (3)에 의해 $\sum_{n=0}^{\infty} p_n(0, 0) = \frac{1}{1 - F(0)} \le \frac{3d}{2}$이다. $x \in \mathbb{Z}^d$이면 $z$를 $z + x$로 보내는 전단사가 전도도를 그대로 두므로(회로망의 예의 (3)의 (ii)) 되돌아오는 회로망의 (2)와 경로 공간의 (8)에 의해 $F(x) = F(0)$이고 $p_n(x, x) = p_n(0, 0)$이다. $F(x) < 1$이므로 되돌아오는 회로망의 (3)에 의해 $\operatorname{hit}(y, x) < 1$인 이웃 $y$가 있다. 마지막 급수는 갱신 등식의 (5)의 (ii)이다.

**(3)의 증명.** $x \ne y$인 두 점에서 $b(x, y) > 0$인 것은 정확히 $c(x, y) > 0$일 때이다. 따라서 $(\mathbb{Z}^d, c)$의 경로는 모두 $(\mathbb{Z}^d, b)$의 경로이고 $(\mathbb{Z}^d, b)$는 연결 회로망이다. $x \ne y$에서 $\alpha\, c(x, y) \le b(x, y) \le \beta\, c(x, y)$이므로 무한 회로망의 비교의 (3)과 (1)에 의해 결론을 얻는다.
:::

## 예시와 반례

:::example[두께가 있는 판]
$h$가 $0$ 이상인 정수이고 $0 \le x(3) \le h$인 $x \in \mathbb{Z}^3$만 남긴 회로망을 봅시다. 바닥 $\mathbb{Z}^2$보다 점과 변이 많으므로 (1)만으로는 판정할 수 없습니다. $\lambda(x) = \max\{|x(1)|, |x(2)|\}$로 층을 나누면 층 $k$와 $k + 1$ 사이의 변은 $(h + 1)(8k + 4)$개입니다. [[cut-bound-for-effective-resistance|절단으로 하는 유효저항의 어림]]의 (2)에 의해 $\{\lambda = 0\}$인 점들과 $\{\lambda > r\}$ 사이의 저항은 $\frac{1}{h + 1} \sum_{k=0}^{r} \frac{1}{8k + 4}$ 이상이고, $0$ 하나와 $\{\lambda > r\}$ 사이의 저항은 그보다 작지 않습니다([[rayleigh-monotonicity|레일리의 단조성]]의 (3)). 이 수는 끝없이 커지므로 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 (3)의 (iii)에 의해 되돌아옵니다. $h$가 아무리 커도 그렇습니다.
:::

:::example[팔분공간의 격자]
세 좌표가 모두 $0$ 이상인 점만 남긴 $\mathbb{Z}^3$의 부분도 되돌아오지 않습니다. 3차원 격자의 걷기의 흐름 $\theta$가 이 부분 안에서만 흐르기 때문입니다. 원점의 이웃이 셋이므로 [[flow-to-infinity|무한으로 가는 흐름]]의 (2)에 의해 원점으로 돌아오지 않을 확률은 $\frac{1}{3 \cdot 3/4} = \frac{4}{9}$ 이상입니다.
:::

:::counterexample[이웃의 수로 하는 판정]
$\mathbb{Z}^2$에서는 점마다 이웃이 넷이고 되돌아옵니다. [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (2)에서 $\mathsf{T}_{3,2}$는 점마다 이웃이 셋인데 되돌아오지 않습니다. 한 점에서 갈 수 있는 곳의 수가 아니라, 멀어질수록 바깥으로 나가는 길이 얼마나 빨리 늘어나는지가 문제입니다.
:::

:::counterexample[상수로 눌리지 않는 전도도]
$\mathbb{Z}^1$에서 $x(1) = k$인 점과 $k + 1$인 점 사이의 전도도를 $2^{|k|}$로 두면, 반직선, 나무, 치우친 걷기의 (3)에 의해 되돌아오지 않습니다. 전도도가 $1$ 이상이지만 위로 유계가 아니라 (3)의 $\beta$가 없습니다. $\mathbb{Z}^3$에서도 전도도를 멀리서 빠르게 줄이면 (3)의 $\alpha$가 없어집니다.
:::

## 확인 질문

:::check[(2)의 (ii)의 $\frac{2}{3d}$ 는 $d$ 가 커지면 $0$ 으로 간다. 높은 차원일수록 돌아오기 쉽다는 뜻인가?]
아닙니다. $\frac{2}{3d}$는 돌아오지 않을 확률의 아래 어림일 뿐이고, $\mathbb{Z}^d$의 변 가운데 $\mathbb{Z}^3$에서 온 것만 써서 얻은 것입니다. 나머지 방향의 변을 쓰지 않았으므로, 실제 확률이 $d$에 따라 어떻게 변하는지는 이 식에서 알 수 없습니다.
:::

:::check[평면에서 두 사람이 저마다 걸으면 다시 만나는가?]
같은 점에서 출발해 저마다 걷는 두 사람의 위치의 차를 $n$걸음마다 봅시다. 걷기의 걸음은 거꾸로 읽어도 같은 확률이므로, 차가 $n$걸음 뒤에 $0$일 확률은 한 사람이 $2n$걸음 뒤에 출발점에 있을 확률 $p_{2n}(0, 0)$과 같습니다. (2)의 (i)에 의해 $\mathbb{Z}^2$에서 이 확률의 급수는 발산하고, $\mathbb{Z}^3$에서는 수렴합니다. 그래서 만나는 횟수의 기댓값이 평면에서는 끝없이 커지고 공간에서는 유계입니다.
:::

:::check[$\mathbb{Z}^2$ 에 변 하나를 더 놓으면 되돌아오지 않게 될 수 있는가?]
그럴 수 없습니다. 무한 회로망의 비교의 (4)에 의해 유한 개의 변을 더하거나 없애도, 연결 회로망이기만 하면 되돌아오는지는 바뀌지 않습니다.
:::
