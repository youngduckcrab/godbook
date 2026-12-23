---
title: 되돌아오는 회로망의 유계 조화함수
title_en: Bounded Harmonic Functions on Recurrent Networks
aliases: [유계 조화함수와 되돌아옴, 회로망의 리우빌 성질, 격자의 유계 조화함수, bounded harmonic functions on recurrent networks, positive harmonic functions on recurrent networks]
kind: theorem
field: probability
msc: ["60J45", "31C20", "60G42"]
level: undergrad
summary: 되돌아오는 회로망에서 한 점 말고는 모두 조화인 유계 함수는 상수이고, 모든 점에서 조화이며 아래로 유계인 함수도 상수이다. 마팅게일을 정해진 점에 닿을 때 멈추어 증명한다. 앞의 성질은 되돌아오는 회로망을 가려낸다. 되돌아오지 않는 회로망에서는 모든 점에서 조화인 유계 함수가 상수가 아닐 수 있음을 이진 나무에서 보인다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, harmonic-function-on-a-network, recurrent-network, renewal-equation-for-returns, half-line-and-tree-networks, polya-theorem, optional-stopping-theorem, harmonic-functions-and-martingales, expectation, linearity-of-expectation, sum-over-a-finite-set, limit-of-sum-and-product, limits-preserve-inequalities, squeeze-lemma, bounded-function, power-of-a-real-number, absolute-value, maximum-principle-on-a-network]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.6 The solution as a fair game (martingale) (p.9–10); 1.2.2 Harmonic functions in two dimensions (p.13–14); 2.1.3 Polya's original question (p.67); 2.1.7, Exercise 2.1.5 (p.72); 2.2.5 Trees are easy to analyze (p.77–80); 2.3.2, Exercise 2.3.3 (p.95); 2.4.2 The type problem (p.102)"
    checked: original
    note: "출처의 1.1.6 은 조화함수의 값을 공정한 내기의 돈으로 읽고, 가장자리에 닿을 때 멈춘 값의 기댓값으로 디리클레 문제의 해와 그 유일성을 설명한다. 1.2.2 는 평면의 유한한 점의 집합에서도 같은 논법이 통한다고 적는다(p.14). (1)의 증명은 이 방법을 무한한 회로망에서 한 점에 닿을 때 멈추는 것으로 바꾼 것이다. 반례 '정수 위의 유계가 아닌 함수'의 첫 함수와 같은 꼴이 1.1.6 의 f(x) = x 이다. 1.1.6 은 빚을 얼마든지 질 수 있으면 0 에서 시작해 1 이 될 때 멈추는 내기가 공정하지 않게 된다는 예를 드는데, 유계라는 가정이 필요한 까닭과 같은 종류의 것이다. 되돌아오는 회로망에서는 어느 점에서 출발해도 정해진 점에 닿는다는 것은 p.67 이 격자에서 설명한다. Exercise 2.3.3(p.95)이 구하게 하는, 0 에 닿을 확률 h_x 는 되돌아오지 않는 회로망에서 0 밖에서 조화이고 유계이며 상수가 아닌 함수로 (3)의 뒤 문장의 예이다. p = 2/3 이면 x ≥ 0 에서 2^(−x) 이고, 이것이 반례 '두 배씩 커지는 반직선의 조화함수'의 끝에 나오는 함수의 값이다. 저항이 1/2^n 인 직선은 Exercise 2.1.5(p.72)에 있고, (5)의 나무는 p.77–80 에서 무한까지의 저항이 1 임을 계산한 나무이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $\operatorname{hit}_N(x, o)$, $\operatorname{hit}(x, o)$와 되돌아오는 회로망, 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이고, $\mathbb{Z}^d$와 나무 $\mathsf{T}_{2,2}$, 깊이 $|t|$는 [[examples-of-networks|회로망의 예]]의 것이다. 유계인 함수는 [[bounded-function|유계인 함수]]의 것이다. $(V, c)$는 연결 회로망이고 $o \in V$이며 $v : V \to \mathbb{R}$는 함수라 하자. $V$는 유한집합이어도 되고 무한집합이어도 된다. 다음이 성립한다.

1. (한 점까지의 전개) $M$이 실수이고 모든 $x \in V$에서 $|v(x)| \le M$이며 $v$가 $V - \{o\}$에서 조화라 하자. 그러면 모든 $x \in V$와 $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &|v(x) - v(o) \operatorname{hit}_N(x, o)| \\
   &\quad \le M \bigl(1 - \operatorname{hit}_N(x, o)\bigr)
   \end{aligned}
   $$
   이다.
2. (되돌아오는 회로망에서) $(V, c)$가 되돌아오는 회로망이라 하자.
   - (i) $v$가 유계이고 $V - \{o\}$에서 조화이면 $v$는 상수함수이다.
   - (ii) $v$가 아래로 유계이고 $V - \{o\}$에서 조화이면 모든 $x \in V$에서 $v(x) \ge v(o)$이다.
   - (iii) $v$가 아래로 유계이고 $V$에서 조화이면 $v$는 상수함수이다. 위로 유계이고 $V$에서 조화일 때도 같다.
3. (판정) $(V, c)$가 되돌아오는 회로망인 것은 정확히 $V - \{o\}$에서 조화인 유계 함수 $V \to \mathbb{R}$가 모두 상수함수일 때이다. 되돌아오지 않는 회로망이면 $x$에서의 값이 $\operatorname{hit}(x, o)$인 함수가 $V - \{o\}$에서 조화이고 유계이며 상수함수가 아니다.
4. (격자) $d \le 2$이면 $\mathbb{Z}^d$에서 조화이고 아래로 유계인 함수는 상수함수이다.
5. (되돌아오지 않는 예) $\mathsf{T}_{2,2}$에서 $h(\emptyset) = \frac{1}{2}$로 두고, $|t| = n \ge 1$인 $t$에서
   $$
   h(t) = \begin{cases} 1 - 2^{-(n+1)} & (t(1) = 1) \\ 2^{-(n+1)} & (t(1) = 2) \end{cases}
   $$
   로 두면, $h$는 $\mathsf{T}_{2,2}$의 모든 점에서 조화이고 모든 값이 $0$과 $1$ 사이에 있으며 상수함수가 아니다.
:::

:::english
Networks and connected networks are those of the entry on networks and conductances, and "harmonic on $D$" is that of the entry on harmonic functions on a network. $\operatorname{hit}_N(x, o)$, $\operatorname{hit}(x, o)$, recurrent networks and transient networks are those of the entry on recurrent networks, and $\mathbb{Z}^d$, the tree $\mathsf{T}_{2,2}$ and the depth $|t|$ are those of the entry on examples of networks. Bounded functions are those of the entry on bounded functions. Let $(V, c)$ be a connected network, $o \in V$, and let $v : V \to \mathbb{R}$ be a function. The set $V$ may be finite or infinite. The following hold.

1. (Expansion up to one point) Let $M$ be a real number with $|v(x)| \le M$ for all $x \in V$, and let $v$ be harmonic on $V - \{o\}$. Then for every $x \in V$ and every integer $N \ge 0$
   $$
   \begin{aligned}
   &|v(x) - v(o) \operatorname{hit}_N(x, o)| \\
   &\quad \le M \bigl(1 - \operatorname{hit}_N(x, o)\bigr).
   \end{aligned}
   $$
2. (On recurrent networks) Let $(V, c)$ be a recurrent network.
   - (i) If $v$ is bounded and harmonic on $V - \{o\}$, then $v$ is constant.
   - (ii) If $v$ is bounded below and harmonic on $V - \{o\}$, then $v(x) \ge v(o)$ for all $x \in V$.
   - (iii) If $v$ is bounded below and harmonic on $V$, then $v$ is constant. The same holds if $v$ is bounded above and harmonic on $V$.
3. (A criterion) $(V, c)$ is a recurrent network if and only if every bounded function $V \to \mathbb{R}$ that is harmonic on $V - \{o\}$ is constant. If it is a transient network, the function whose value at $x$ is $\operatorname{hit}(x, o)$ is harmonic on $V - \{o\}$, bounded and not constant.
4. (Lattices) If $d \le 2$, a function harmonic on $\mathbb{Z}^d$ and bounded below is constant.
5. (A transient example) On $\mathsf{T}_{2,2}$ put $h(\emptyset) = \frac{1}{2}$, and for $t$ with $|t| = n \ge 1$ put
   $$
   h(t) = \begin{cases} 1 - 2^{-(n+1)} & (t(1) = 1) \\ 2^{-(n+1)} & (t(1) = 2). \end{cases}
   $$
   Then $h$ is harmonic at every point of $\mathsf{T}_{2,2}$, all its values lie between $0$ and $1$, and it is not constant.
:::

## 직관

조화함수의 값은 이웃에서의 값의 평균이고, 걷기를 따라 읽으면 공정한 내기의 돈입니다. 되돌아오는 회로망에서는 어느 점에서 출발하든 $N$걸음 안에 $o$에 닿을 확률이 $1$에 가까워집니다. $o$에 닿으면 멈추기로 하면, 멈춘 값은 거의 언제나 $v(o)$입니다. 내기가 공정하므로 처음 값 $v(x)$도 $v(o)$와 같아야 합니다.

"거의 언제나"의 나머지를 다루는 데 유계라는 가정이 쓰입니다. 아직 $o$에 닿지 못한 걷기의 확률은 $0$으로 가지만, 그동안 값이 끝없이 커질 수 있다면 그 몫이 평균에 남을 수 있습니다. 값이 $M$을 넘지 못하면 그 몫은 확률의 $M$배 이하입니다.

되돌아오지 않는 회로망에서는 걷기가 어느 쪽으로 멀어지는지에 값을 매길 수 있습니다. 이진 나무의 $h$는 첫째 가지 깊은 곳에서 $1$에, 둘째 가지 깊은 곳에서 $0$에 가까운 함수입니다. 한쪽 가지로 멀리 들어가면 다른 가지로 돌아올 확률이 작아서 이런 함수가 생깁니다.

## 증명

:::idea
$V - \{o\}$를 벗어날 때, 곧 $o$에 닿을 때 멈춘 값의 기댓값을 닿은 경우와 닿지 못한 경우로 나눈다. (2)는 $N$을 키운 것이다.
:::

:::hint
$D = V - \{o\}$는 무한집합일 수 있지만 [[harmonic-functions-and-martingales|조화함수와 마팅게일]]의 (2)의 (i)은 $D$가 무한집합이어도 됩니다.
:::

:::hint
$v \ge 0$이면 $o$에 닿지 못한 경우의 몫을 버려도 부등식 하나가 남습니다. $V$에서 조화이면 $o$를 아무 점으로나 바꿀 수 있습니다.
:::

:::proof
$D = V - \{o\}$로 두자. $x \in V$이고 $N$이 $0$ 이상인 정수라 하자. $\operatorname{Pa}_N(x)$, $\mathbb{E}^x_N$은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이고, $\tau_D$는 조화함수와 마팅게일의 것이다.

**멈춘 값의 기댓값.** $v$가 $D$에서 조화라 하자. 조화함수와 마팅게일의 (2)의 (i)에 의해 $t$번째 항의 $\omega$에서의 값이 $v(\omega(\min\{\tau_D(\omega), t\}))$인 열은 마팅게일이다. $\omega(0) = x$이므로 $0$번째 항은 값이 $v(x)$인 상수이고, 마팅게일의 첫 항과 끝 항의 기댓값은 같다([[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)을 상수함수 $N$에 쓴다). $H$를 $\omega(t) = o$인 $0 \le t \le N$이 있는 $\omega \in \operatorname{Pa}_N(x)$ 전체의 집합이라 하자. 그 확률은 $\operatorname{hit}_N(x, o)$이다. $\omega \in H$이면 $\omega(\tau_D(\omega)) = o$이고, $\omega \notin H$이면 $\tau_D(\omega) = N$이다. $\chi_{H'}$을 $H$의 여사건의 지시확률변수라 하면
$$
\begin{aligned}
&v(x) = v(o) \operatorname{hit}_N(x, o) \\
&\qquad + \mathbb{E}^x_N\bigl(v(\omega(N))\, \chi_{H'}\bigr)
\end{aligned}
$$
이다. 이것을 (∗)라 하자.

**(1)의 증명.** $H$의 여사건의 확률은 $1 - \operatorname{hit}_N(x, o)$이고 $|v(\omega(N))| \le M$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (3)에 의해 (∗)의 마지막 항의 절댓값은 $M(1 - \operatorname{hit}_N(x, o))$ 이하이다.

**(2)의 증명.** 되돌아오는 회로망의 (3)에 의해 모든 $x$에서 $\operatorname{hit}_N(x, o)$는 $N$이 커질 때 $1$로 수렴한다.

(i) (1)의 오른쪽은 $0$으로, 왼쪽은 $|v(x) - v(o)|$로 수렴하므로 $v(x) = v(o)$이다.

(ii) $s$가 실수이고 모든 $x$에서 $v(x) \ge s$라 하자. $w = v - s$는 $0$ 이상이고 회로망 위의 조화함수의 (2)에 의해 $D$에서 조화이다. $w$에 (∗)를 쓰면 마지막 항이 $0$ 이상이므로 모든 $N$에서 $w(x) \ge w(o) \operatorname{hit}_N(x, o)$이다. $N$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $w(x) \ge w(o)$, 곧 $v(x) \ge v(o)$이다.

(iii) $v$가 아래로 유계이고 $V$에서 조화라 하자. $x, y \in V$이면 $v$는 $V - \{y\}$에서도, $V - \{x\}$에서도 조화이므로 (ii)를 두 번 써서 $v(x) \ge v(y)$와 $v(y) \ge v(x)$를 얻는다. 위로 유계이면 $-v$에 이것을 쓴다.

**(3)의 증명.** 되돌아오는 회로망이면 (2)의 (i)이다. 되돌아오지 않는 회로망이라 하고 $g(x) = \operatorname{hit}(x, o)$로 두자. $0 \le g(x) \le 1$이고, $x \ne o$이면 되돌아오는 회로망의 (1)의 (iii)에 의해 $g(x) = \sum_{y \in \operatorname{nb}(x)} p(x, y) g(y)$이므로 회로망 위의 조화함수의 (1)에 의해 $g$는 $V - \{o\}$에서 조화이다. $g(o) = 1$이다. [[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)의 (i)에 의해 $o$로 되돌아오지 않으므로, 되돌아오는 회로망의 (3)에 의해 $g(x) < 1$인 $x$가 있다. 곧 $g$는 상수함수가 아니다.

**(4)의 증명.** [[polya-theorem|폴리아 정리]]의 (1)에 의해 $\mathbb{Z}^d$는 되돌아오는 회로망이므로 (2)의 (iii)을 쓴다.

**(5)의 증명.** 전도도는 모두 $1$이다. 조화인 것은 정확히 값이 이웃에서의 값의 평균일 때이다(회로망 위의 조화함수의 (1)). $\emptyset$의 두 이웃에서의 값은 $\frac{3}{4}$과 $\frac{1}{4}$이고 평균은 $\frac{1}{2} = h(\emptyset)$이다. $|t| = n \ge 1$이고 $t(1) = 2$라 하자. $t$의 이웃은 끝항을 뗀 점과, 끝에 $1$이나 $2$를 덧붙인 두 점이다. 끝항을 뗀 점에서의 값은 $n \ge 2$이면 $2^{-n}$이고 $n = 1$이면 $h(\emptyset) = \frac{1}{2} = 2^{-n}$이다. 덧붙인 두 점에서의 값은 $2^{-(n+2)}$이다. 세 값의 평균은
$$
\begin{aligned}
&\frac{1}{3} \bigl( 2^{-n} + 2 \cdot 2^{-(n+2)} \bigr) \\
&\ = \frac{1}{3} \cdot 3 \cdot 2^{-(n+1)} = h(t)
\end{aligned}
$$
이다. $t(1) = 1$이면 $t$와 그 이웃에서 $1 - h$의 값이 $t(1) = 2$일 때의 $h$의 값과 같으므로($1 - h(\emptyset) = \frac{1}{2}$이다) $1 - h$가 $t$에서 조화이고, 따라서 $h$도 $t$에서 조화이다. $n \ge 1$이면 $0 < 2^{-(n+1)} \le \frac{1}{4}$이므로 값은 모두 $0$과 $1$ 사이에 있다.
:::

## 예시와 반례

:::example[유한한 회로망]
$V$가 유한집합이면 되돌아오는 회로망이고 모든 함수가 유계이므로, (2)의 (i)에 의해 한 점 말고 모두 조화인 함수는 상수입니다. [[maximum-principle-on-a-network|회로망의 최대 원리와 유일성]]에서 값을 정한 점이 하나뿐일 때의 유일성과 같은 결론입니다.
:::

:::counterexample[정수 위의 유계가 아닌 함수]
전도도가 모두 $1$인 직선은 되돌아오는 회로망입니다. $v(k) = k$는 모든 점에서 조화이지만 상수가 아닙니다. 위로도 아래로도 유계가 아니어서 (2)의 (iii)을 쓸 수 없습니다. $v(k) = |k|$는 $0$ 말고 모든 점에서 조화이고 아래로 유계이지만 상수가 아닙니다. 이때는 (2)의 (ii)가 말하는 대로 $0$에서 가장 작은 값을 갖습니다.
:::

:::counterexample[두 배씩 커지는 반직선의 조화함수]
$0$ 이상인 정수 위에서 $c(k, k + 1) = 2^k$인 반직선은 되돌아오지 않는 회로망입니다. 그런데 모든 점에서 조화인 함수는 상수뿐입니다. $0$의 이웃은 $1$뿐이므로 $v(1) = v(0)$이고, $v(k) = v(k - 1)$이면 $k$에서의 등식 $2^{k-1}(v(k) - v(k-1)) + 2^k(v(k) - v(k + 1)) = 0$에서 $v(k + 1) = v(k)$이기 때문입니다. 그러므로 (3)의 판정에서 "$V - \{o\}$에서 조화"를 "$V$에서 조화"로 바꿀 수 없습니다. $0$ 말고 모든 점에서 조화이고 유계이며 상수가 아닌 함수로는 $k$에서의 값이 $\operatorname{hit}(k, 0) = 2^{-k}$인 함수가 있습니다. 이 값은 다음과 같이 얻습니다. [[half-line-and-tree-networks|반직선, 나무, 치우친 걷기]]의 (1)에서 $F(0) = \frac{1}{2}$이고 첫걸음은 늘 $1$로 가므로 $\operatorname{hit}(1, 0) = \frac{1}{2}$입니다. 위의 등식에 의해 이웃한 두 값의 차는 한 칸 갈 때마다 반이 됩니다.
:::

## 확인 질문

:::check[(1)에서 $x = o$ 이면 무엇을 말하는가?]
$\operatorname{hit}_N(o, o) = 1$이므로 $|v(o) - v(o)| \le 0$입니다. $V = \{o\}$일 때도 이 경우뿐입니다.
:::

:::check[이진 나무의 $h$ 는 $\emptyset$ 에 닿을 확률로 적을 수 있는가?]
그렇습니다. $\mathsf{T}_{2,2}$의 걷기에서 깊이만 보면, $0$에서는 $1$로 가고 $n \ge 1$에서는 확률 $\frac{2}{3}$로 깊어지고 $\frac{1}{3}$로 얕아집니다. 이것은 전도도가 두 배씩 커지는 반직선의 걷기와 같은 규칙이므로, 깊이가 $n$인 점에서 $\emptyset$에 닿을 확률은 $2^{-n}$입니다. 그래서 둘째 가지에서 $h(t) = \frac{1}{2} \operatorname{hit}(t, \emptyset)$이고, 첫째 가지에서 $h(t) = 1 - \frac{1}{2} \operatorname{hit}(t, \emptyset)$입니다.
:::

:::check[평면 격자에서 $x$ 에서의 값이 $x(1)x(2)$ 인 함수는 조화인가?]
조화입니다. 네 이웃에서의 값을 더하면 $(x(1) + 1)x(2) + (x(1) - 1)x(2) + x(1)(x(2) + 1) + x(1)(x(2) - 1) = 4x(1)x(2)$입니다. 상수가 아니지만 위로도 아래로도 유계가 아니므로 (4)와 어긋나지 않습니다.
:::
