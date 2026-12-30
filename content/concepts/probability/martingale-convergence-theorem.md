---
title: 마팅게일 수렴 정리
title_en: Martingale Convergence Theorem
aliases: [두브의 마팅게일 수렴 정리, 하방 마팅게일 수렴 정리, 0 이상인 상방 마팅게일의 수렴, 거의 확실한 수렴, Doob's martingale convergence theorem, almost sure martingale convergence, convergence of nonnegative supermartingales]
kind: theorem
field: probability
msc: ["60G42"]
level: undergrad
summary: "양의 부분의 평균이 유계인 하방 마팅게일과 0 이상인 상방 마팅게일은 거의 확실히 실수로 수렴하고 극한은 적분가능하다는 것을 상향 교차 부등식으로 증명한다. 유계인 마팅게일에서는 극한이 평균을 지키고, 정숫값이면 언젠가부터 움직이지 않는다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, null-sets-for-a-set-algebra, independent-coordinates-and-transfer, martingale-on-a-path-space, stopping-times-on-a-path-space, upcrossing-inequality, markov-inequality-for-random-variables, rationals-are-countable, operations-on-countable-sets]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 7.2절, Proposition 7.10 (p.52–53), 4장 4절, 첫 문단의 셈 (p.108), Theorem 4.3, Corollary 4.4 (p.109), Example 4.5 (p.110)"
    checked: original
    note: "Theorem 4.3 은 절댓값의 평균이 유계인 하방 마팅게일의 거의 확실한 수렴이고, 4절 첫 문단에 이 조건이 양의 부분의 평균이 유계라는 것과 같다는 셈이 있다. Corollary 4.4 는 0 이상인 상방 마팅게일의 경우이다. (1)과 (2)가 각각 이것에 해당한다. 출처는 상향 교차 부등식에서 극한이 확장된 실수로 있다는 것을 얻고 파투의 보조정리로 유한함을 보인다. 이 항목은 경로가 ±∞ 로 발산하는 사건의 확률을 유한한 시각의 확률로 눌러 따로 0 임을 보인다. Corollary 4.4 의 진술은 거의 확실한 수렴만 말하고, 그 증명에는 평균에서도(L¹) 수렴한다고 인쇄되어 있다. 바로 뒤의 Example 4.5 는 0 이상인 마팅게일이 평균에서는 수렴하지 않는 예이다. 예시 '0 에 닿으면 멈추는 걷기'가 이 Example 4.5 이다. Proposition 7.10 은 공정한 걷기의 상한이 ∞, 하한이 −∞ 라는 것이고, 반례 '수렴하지 않는 마팅게일'과 같은 대상이다."
  - ref: mathlib4-martingales-and-concentration
    loc: "Convergence.lean:182, Convergence.lean:189, Convergence.lean:207"
    checked: original
    note: "절댓값의 평균이 유계인 하방 마팅게일의 상향 교차의 횟수가 거의 확실히 유한하다는 것과 거의 확실한 수렴이다."
  - ref: afp-markov-chains-and-martingales
    loc: "Doob_Convergence.thy:16"
    checked: original
    note: "양의 부분의 평균이 유계인 하방 마팅게일이 거의 확실히 적분가능한 극한으로 수렴한다는 형식화된 진술이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Example 2.4.6 (p.32–33), Example 2.4.7 (p.33), 6.7절 Example 6.7.6 (p.97)"
    checked: original
    note: "Example 6.7.6 은 값이 0 과 N 사이인 마팅게일이 0 이나 N 에서 끝나고 N 에서 끝날 확률이 처음 값을 N 으로 나눈 것이라는 것이다. 예시 '두 벽 사이에서 끝나는 내기'와 같은 발상이고, 이 예시의 걷기는 Example 2.4.6 의 걷기이다. 둘째 확인 질문의 두 배가 되거나 0 이 되는 마팅게일은 Example 2.4.7 의 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C}$, $P$, $\{0, \dots, n\}$의 함수, 마팅게일, 하방 마팅게일, 상방 마팅게일, $z^+ = \max\{z, 0\}$은 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고, 기댓값과 적분가능은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $\Omega$ 위의 실수값 함수의 열 $(M_n)_{n \ge 0}$에 대하여, 실수열 $(M_n(x))$가 실수로 수렴하는 $x$에서는 그 극한, 나머지 $x$에서는 $0$을 값으로 하는 함수를 $M_\infty : \Omega \to \mathbb{R}$로 쓴다.

다음이 성립한다.

1. (하방 마팅게일) $(M_n)$이 하방 마팅게일이고 실수 $C$가 있어 모든 $n$에서 $\mathbb{E}(M_n^+) \le C$라 하자. 그러면 거의 확실히 $(M_n(x))$는 실수로 수렴한다. $M_\infty$는 적분가능하고
   $$
   \mathbb{E}(|M_\infty|) \le 2C - \mathbb{E}(M_0)
   $$
   이다. 모든 $n$에서 $\mathbb{E}(|M_n|) \le C$이면 이 가정이 성립한다.
2. ($0$ 이상인 상방 마팅게일) $(M_n)$이 상방 마팅게일이고 모든 $M_n \ge 0$이면, 거의 확실히 $(M_n(x))$는 실수로 수렴한다. $M_\infty$는 적분가능하고 $\mathbb{E}(M_\infty) \le \mathbb{E}(M_0)$이다. 특히 $0$ 이상인 마팅게일에서도 그렇다.
3. (유계인 마팅게일) $(M_n)$이 마팅게일이고 실수 $K$가 있어 거의 확실히 모든 $n$에서 $|M_n| \le K$라 하자. 그러면 거의 확실히 $M_n \to M_\infty$이고 $\lim_{n \to \infty} \mathbb{E}(|M_\infty - M_n|) = 0$이다. 모든 $n$과 $\{0, \dots, n\}$으로 정해지는 모든 집합 $A$에서
   $$
   \mathbb{E}(M_\infty\,\chi_A) = \mathbb{E}(M_n\,\chi_A)
   $$
   이고, 특히 $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$이다.
4. (정숫값) (1)이나 (2)의 가정이 성립하고 모든 $M_n$의 값이 정수이면, 거의 확실히 어떤 $n$부터 $M_n(x) = M_{n+1}(x) = \cdots$이다.
:::

:::english
$\Omega = S^{\mathbb{Z}_{\ge 0}}$, $\mathcal{C}$, $P$, functions of $\{0, \dots, n\}$, martingales, submartingales, supermartingales and $z^+ = \max\{z, 0\}$ are as in the entry on martingales on a path space; expectation and integrability as in the entry on expectation on a path space; "almost surely" as in the entry on events with determined probability. For a sequence $(M_n)_{n \ge 0}$ of real-valued functions on $\Omega$, write $M_\infty : \Omega \to \mathbb{R}$ for the function whose value is the limit of the real sequence $(M_n(x))$ at those $x$ where it converges to a real number, and $0$ at all other $x$.

The following hold.

1. (Submartingales) Let $(M_n)$ be a submartingale and let $C$ be a real number with $\mathbb{E}(M_n^+) \le C$ for every $n$. Then almost surely $(M_n(x))$ converges to a real number. $M_\infty$ is integrable and
   $$
   \mathbb{E}(|M_\infty|) \le 2C - \mathbb{E}(M_0).
   $$
   The hypothesis holds if $\mathbb{E}(|M_n|) \le C$ for every $n$.
2. (Nonnegative supermartingales) If $(M_n)$ is a supermartingale and every $M_n \ge 0$, then almost surely $(M_n(x))$ converges to a real number. $M_\infty$ is integrable and $\mathbb{E}(M_\infty) \le \mathbb{E}(M_0)$. In particular this holds for nonnegative martingales.
3. (Bounded martingales) Let $(M_n)$ be a martingale and let $K$ be a real number such that almost surely $|M_n| \le K$ for every $n$. Then $M_n \to M_\infty$ almost surely and $\lim_{n \to \infty} \mathbb{E}(|M_\infty - M_n|) = 0$. For every $n$ and every set $A$ determined by $\{0, \dots, n\}$,
   $$
   \mathbb{E}(M_\infty\,\chi_A) = \mathbb{E}(M_n\,\chi_A),
   $$
   and in particular $\mathbb{E}(M_\infty) = \mathbb{E}(M_0)$.
4. (Integer values) If the hypothesis of (1) or (2) holds and all values of every $M_n$ are integers, then almost surely $M_n(x) = M_{n+1}(x) = \cdots$ from some $n$ on.
:::

## 직관

줄지 않고 위로 유계인 실수열은 수렴합니다. 마팅게일 수렴 정리는 이것의 확률판입니다. 하방 마팅게일은 평균하여 줄지 않는 열이고, 양의 부분의 평균이 유계라는 것은 위로 너무 커지지 않는다는 조건입니다. 그러면 경로 하나하나가 거의 확실히 수렴합니다. 같은 까닭으로 평균하여 늘지 않고 $0$ 아래로 내려가지 않는 열도 수렴합니다.

수렴하지 못하는 길은 두 가지뿐입니다. 두 높이 사이를 끝없이 오르내리거나, $\infty$나 $-\infty$로 달아나는 것입니다. 앞의 길은 [[upcrossing-inequality|상향 교차 부등식]]이 막습니다. 오르내린 횟수의 평균이 시각 $N$에 관계없이 유계이므로 끝없이 오르내릴 확률은 $0$입니다. 뒤의 길은 절댓값의 평균이 유계라는 것이 막습니다. 평균이 유계인데 절댓값이 한꺼번에 아주 커지는 일의 확률은 작아야 하기 때문입니다.

극한이 있다는 것과 평균이 극한까지 따라간다는 것은 다릅니다. $1$에서 출발해 $0$에 닿으면 멈추는 공정한 걷기는 $0$ 이상인 마팅게일이므로 수렴하고, 정숫값이므로 언젠가 멈춥니다. 멈출 곳은 $0$밖에 없습니다. 평균은 모든 시각에서 $1$인데 극한은 거의 확실히 $0$입니다. (2)의 부등식이 등식이 되려면 다른 조건이 있어야 하고, (3)은 유계이면 충분하다고 말합니다.

(4)는 쓰기 쉬운 꼴입니다. 정숫값인 $0$ 이상의 마팅게일은 거의 확실히 언젠가부터 움직이지 않습니다. 움직이지 않을 수 있는 상태가 몇 개뿐인 과정에서는 이것만으로 끝이 어떻게 되는지 알 수 있습니다.

## 증명

:::idea
모든 유리수 쌍 $a < b$에서 상향 교차의 횟수가 거의 확실히 유계임을 보인다. 쌍은 가산 개이므로 예외를 한꺼번에 모을 수 있다. 그러면 경로는 거의 확실히 실수로 수렴하거나 $\pm\infty$로 발산한다. $\pm\infty$로 발산하는 사건은 "어떤 시각부터 언제나 $|M_n| \ge q$"인 사건들로 덮고, 그 확률을 마르코프 부등식으로 누른다. 극한의 적분가능성은 파투의 부등식이다.
:::

:::hint
$|z| = 2z^+ - z$이다. 하방 마팅게일에서는 $\mathbb{E}(M_n) \ge \mathbb{E}(M_0)$이므로 $\mathbb{E}(|M_n|)$의 상계가 나온다.
:::

:::hint
횟수가 유계가 아닌 사건은 $\bigcap_{k} \bigcup_{N} \{U_N \ge k\}$이다. $\{U_N \ge k\}$는 $N$이 커질 때 늘어나고 확률은 $k$에 반비례하는 수로 눌린다.
:::

:::proof
[[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[martingale-on-a-path-space|무한 시각의 마팅게일]], [[upcrossing-inequality|상향 교차 부등식]]의 번호를 차례로 "기댓값의 (n)", "사건의 (n)", "극한의 (n)", "마팅게일의 (n)", "교차의 (n)"으로 인용한다. 유한 시각의 $0$ 이상인 함수 $f$와 양의 실수 $\lambda$에 대하여 $\lambda P(f \ge \lambda) \le \mathbb{E}(f)$이다. $\lambda\chi_{\{f \ge \lambda\}} \le f$이기 때문이고, 이것은 [[markov-inequality-for-random-variables|마르코프 부등식]]이다. 유한 시각의 적분가능한 함수들에는 언제나 표준 급수 표현의 족이 있다.

**(1)** $|z| = 2z^+ - z$이고 마팅게일의 (2)에 의해 $\mathbb{E}(M_n) \ge \mathbb{E}(M_0)$이므로, $C' = 2C - \mathbb{E}(M_0)$으로 두면 모든 $n$에서
$$
\mathbb{E}(|M_n|) = 2\,\mathbb{E}(M_n^+) - \mathbb{E}(M_n) \le C'
$$
이다. $C \ge 0$이다.

*오르내림.* [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)의 전사를 써서 유리수의 순서쌍을 $(a_l, b_l)$($l \in \mathbb{N}$)로 늘어놓는다. 자연수 $l$, $k$, $N$에 대하여 $a_l < b_l$이면
$$
A_{l,k,N} = \{U_N^M[a_l, b_l] \ge k\},
$$
아니면 $A_{l,k,N} = \emptyset$으로 둔다. 이 집합들은 $\{0, \dots, N\}$으로 정해지므로 $\mathcal{C}$의 원소이고, 따라서 급수 표현의 족이 있다. $N$이 커질 때 늘어난다. $(z - a)^+ \le z^+ + |a|$이므로 교차의 (2)의 (i)과 마르코프 부등식에 의해, $a_l < b_l$이면
$$
P(A_{l,k,N}) \le \frac{C + |a_l|}{k\,(b_l - a_l)}
$$
이다. 오른쪽은 $N$에 관계없다.

$E_{l,k} = \bigcup_{N=1}^{\infty} A_{l,k,N}$, $E_l = \bigcap_{k=1}^{\infty} E_{l,k}$로 두자. 사건의 (4)의 (iv)를 $K = \mathbb{N} \times \mathbb{N}$에 쓰면 $(E_{l,k})_{(l,k)}$의 급수 표현의 족이 $A_{l,k,N}$들의 족만으로 정해지고, 다시 $K = \mathbb{N}$에 쓰면 $(E_l)_{l \in \mathbb{N}}$의 급수 표현의 족이 정해진다. 사건의 (3)의 (ii)에 의해 $a_l < b_l$이면 $P(E_{l,k}) \le \tfrac{C + |a_l|}{k(b_l - a_l)}$이고, 모든 $k$에서 $E_l \subseteq E_{l,k}$이므로 $P(E_l) = 0$이다. $a_l \ge b_l$이면 $E_l = \emptyset$이다. $(E_l)$의 급수 표현의 족이 주어져 있으므로 사건의 (4)의 (ii)에 의해
$$
P\Bigl(\bigcup_{l=1}^{\infty} E_l\Bigr) \le \sum_{l=1}^{\infty} P(E_l) = 0
$$
이다. $x$가 어느 $E_l$에도 속하지 않으면, $a < b$인 모든 유리수에서 $\{U_N^M[a, b](x) : N \ge 0\}$은 위로 유계이다. 교차의 (3)에 의해 거의 확실히 $(M_n(x))$는 실수로 수렴하거나 $\infty$나 $-\infty$로 발산한다.

*달아남.* 자연수 $q$, $m$, $j$에 대하여 $D_{q,m,j} = \{|M_{m+j}| \ge q\} \in \mathcal{C}$라 하고
$$
\begin{aligned}
D_{q,m} &= \bigcap_{j=1}^{\infty} D_{q,m,j}, \\
D_q &= \bigcup_{m=1}^{\infty} D_{q,m}
\end{aligned}
$$
으로 두자. 사건의 (4)의 (iv)에 의해 $(D_{q,m})_{(q,m)}$과 $(D_q)_{q}$의 급수 표현의 족이 차례로 정해진다. $P(D_{q,m}) \le P(|M_{m+1}| \ge q) \le C'/q$이고 $D_{q,m}$은 $m$이 커질 때 늘어나므로, 사건의 (4)의 (i)에 의해 $P(D_q) \le C'/q$이다. $(M_n(x))$가 $\infty$나 $-\infty$로 발산하면 $x$는 모든 $D_q$에 속한다. $\bigcap_{q=1}^{\infty} D_q$의 확률은 사건의 (4)의 (i)에 의해 정해지고 모든 $q$에서 $C'/q$ 이하이므로 $0$이다. 그러므로 발산하는 $x$ 전체의 집합은 $P$-영집합의 부분집합이고, [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (i)에 의해 $P$-영집합이다. 두 결과를 합치면(같은 항목의 (2)의 (iii)) 거의 확실히 $(M_n(x))$는 실수로 수렴하고, 거의 확실히 $M_n \to M_\infty$이다.

*적분가능.* 거의 확실히 $M_n^+ \to M_\infty^+$이고 $(-M_n)^+ \to (-M_\infty)^+$이며 $|M_n| \to |M_\infty|$이다. 세 열은 $0$ 이상이고 기댓값이 모두 $C'$ 이하이므로 극한의 (6)에 의해 극한은 적분가능하고 $\mathbb{E}(|M_\infty|) \le C'$이다. $M_\infty = M_\infty^+ - (-M_\infty)^+$도 적분가능하다. 마지막 문장은 $M_n^+ \le |M_n|$이기 때문이다.

**(2)** $(-M_n)$은 하방 마팅게일이고 $(-M_n)^+ = 0$이므로 $C = 0$으로 (1)을 쓴다. 거의 확실히 $M_n \to M_\infty$이고 $M_n \ge 0$, $\mathbb{E}(M_n) \le \mathbb{E}(M_0)$이므로 극한의 (6)에 의해 $\mathbb{E}(M_\infty) \le \mathbb{E}(M_0)$이다.

**(3)** $\mathbb{E}(|M_n|) \le K$이므로 (1)에 의해 거의 확실히 $M_n \to M_\infty$이고, 극한의 (5)의 (ii)에 의해 $\mathbb{E}(|M_\infty - M_n|)$은 $0$으로 수렴한다. $A$가 $\{0, \dots, n\}$으로 정해지는 집합이고 $m \ge n$이면 마팅게일의 (2)에 의해 $\mathbb{E}(M_m\chi_A) = \mathbb{E}(M_n\chi_A)$이다. 기댓값의 (5)의 (iv)에 의해 $M_\infty\chi_A$는 적분가능하고
$$
\begin{aligned}
&|\mathbb{E}(M_\infty\chi_A) - \mathbb{E}(M_n\chi_A)| \\
&\quad = |\mathbb{E}\bigl((M_\infty - M_m)\chi_A\bigr)| \\
&\quad \le \mathbb{E}(|M_\infty - M_m|)
\end{aligned}
$$
이다. $m$을 키우면 왼쪽은 $0$이다. $A = \Omega$, $n = 0$으로 두면 마지막 등식이다.

**(4)** $(M_n(x))$가 수렴하면 어떤 $n_0$이 있어 $n \ge n_0$인 모든 $n$에서 $|M_{n+1}(x) - M_n(x)| < 1$이다. 두 값이 정수이므로 $M_{n+1}(x) = M_n(x)$이다.
:::

## 예시와 반례

:::example[0 에 닿으면 멈추는 걷기]
$S = \{1, -1\}$에서 좌표가 서로 독립이고 모든 자연수 $t$에서 $P(X_t = 1) = P(X_t = -1) = \tfrac{1}{2}$이라 하자([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)). $W_n = 1 + X_1 + \dots + X_n$은 마팅게일이고, $\tau$를 $W_n = 0$인 가장 작은 $n$이라 하면 $M_n = W_{\min\{\tau, n\}}$도 마팅게일이다([[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 (2)). $M_n$은 $0$ 이상인 정수이므로 (4)에 의해 거의 확실히 언젠가부터 움직이지 않는다. $\tau(x) > n$이면 $|M_{n+1}(x) - M_n(x)| = 1$이므로, 움직이지 않는 경로에서는 $\tau(x) < \infty$이고 극한은 $0$이다. 따라서 거의 확실히 $\tau < \infty$이고 $M_\infty = 0$이다. 모든 $n$에서 $\mathbb{E}(M_n) = 1$인데 $\mathbb{E}(M_\infty) = 0$이므로 (2)의 부등식은 등식이 아닐 수 있다.
:::

:::example[두 벽 사이에서 끝나는 내기]
$L$이 자연수이고 $z$가 $0 \le z \le L$인 정수라 하자. $z$에서 시작한 공정한 걷기를 $0$이나 $L$에 닿으면 멈춘 과정은 값이 $0$ 이상 $L$ 이하인 마팅게일이다. (4)에 의해 거의 확실히 $0$이나 $L$에서 멈추고, (3)에 의해 $\mathbb{E}(M_\infty) = z$이다. $M_\infty$의 값은 거의 확실히 $0$이나 $L$이므로 $L$에서 끝날 확률은 $\tfrac{z}{L}$이다. 기다리는 시간의 평균을 셈하지 않고 답을 얻는다.
:::

:::counterexample[수렴하지 않는 마팅게일]
공정한 걷기 $S_n = X_1 + \dots + X_n$은 $|S_{n+1} - S_n| = 1$이므로 어느 경로에서도 수렴하지 않는다. (1)에 의해 $\mathbb{E}(S_n^+)$은 유계가 아니다. 실제로 $\mathbb{E}(S_n) = 0$이므로 $\mathbb{E}(|S_n|) = 2\,\mathbb{E}(S_n^+)$도 유계가 아니다. 평균이 일정하다는 것만으로는 수렴하지 않는다.
:::

:::counterexample[거의 확실히 음의 무한대로 가는 마팅게일]
좌표가 서로 독립이고 자연수 $n$마다 $\xi_n$이 확률 $(\tfrac{1}{2})^n$으로 $2^n - 1$, 확률 $1 - (\tfrac{1}{2})^n$으로 $-1$이라 하자(상태의 집합을 $\{-1\} \cup \{2^n - 1 : n \in \mathbb{N}\}$으로 두고 $\xi_n = X_n$으로 한다). $\mathbb{E}(\xi_n) = (\tfrac{1}{2})^n(2^n - 1) - 1 + (\tfrac{1}{2})^n = 0$이므로 $M_n = \xi_1 + \dots + \xi_n$은 마팅게일이다. $\sum_{n=1}^{\infty} (\tfrac{1}{2})^n < \infty$이므로 보렐–칸텔리([[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iii))에 의해 거의 확실히 유한 개를 뺀 모든 $n$에서 $\xi_n = -1$이고, $M_n$은 $-\infty$로 발산한다. 판마다 공정한 내기를 계속했는데 거의 확실히 끝없이 잃는다.
:::

## 확인 질문

:::check[(1)에서 하방 마팅게일의 $\mathbb{E}(M_n^+)$ 대신 $\mathbb{E}\bigl((-M_n)^+\bigr)$이 유계라고만 하면 수렴하는가?]
아니다. $M_n = n$인 상수함수의 열은 하방 마팅게일이고 $(-M_n)^+ = 0$이지만 $\infty$로 발산한다. 평균하여 늘어나는 열은 위에서 막아야 한다.
:::

:::check[$0$ 이상인 마팅게일이 거의 확실히 $0$으로 수렴하면 $M_0 = 0$인가?]
아니다. $1$에서 시작해 매번 확률 $\tfrac{1}{2}$로 두 배가 되고 확률 $\tfrac{1}{2}$로 $0$이 되는 마팅게일은 거의 확실히 $0$으로 수렴한다. 다만 이 마팅게일이 유계이면 (3)에 의해 $\mathbb{E}(M_0) = \mathbb{E}(M_\infty) = 0$이므로 거의 확실히 $M_0 = 0$이다.
:::
