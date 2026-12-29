---
title: 등차수열 위에서의 밀도 증가
title_en: Density Increment on an Arithmetic Progression
aliases: [밀도 증가 보조정리, 로스의 밀도 증가, density increment lemma, density increment strategy]
kind: lemma
field: combinatorics
msc: ["11B30", "11B25", "11J13"]
level: undergrad
summary: 1 부터 N 까지의 정수에서 밀도가 δ 이고 세 항 등차수열이 없는 집합은, N 이 충분히 크면 길이가 L 이상 2L − 1 이하인 어떤 등차수열 위에서 밀도가 δ + δ²/16 이상이다. 디리클레 근사 정리로 파동이 거의 상수인 등차수열로 구간을 나눈다.
requires: [three-term-progression-free-sets, fourier-coefficient-of-progression-free-set, van-der-waerden-theorem, dirichlet-approximation-theorem, division-theorem, complex-exponential-function, addition-law-of-complex-exponential, unit-circle-parametrization, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, trigonometric-values-and-pi-estimates, modulus-of-complex-number, complex-finite-sum, sum-over-a-finite-set, absolute-value]
proof: full
sources:
  - ref: zhang-roth-type-theorems
    loc: "4.1.3. Density Increment Strategy, p. 8"
    checked: original
    note: "보어 집합 위에서 세 항 등차수열이 예상만큼 많거나, 아니면 더 작은 보어 집합 위에서 밀도가 늘어난다는 이분법과 그것을 되풀이하는 방법을 설명한다. 여기서는 보어 집합 대신 등차수열을 쓴다. 이 항목의 상수 1/16 과 103, 구간을 나누는 방법은 여기서 계산한 것이다."
  - ref: green-finite-field-models
    loc: "3. Uniformity, Lemma 3.4 와 그 증명, pp. 5–6"
    checked: original
    note: "유한체 위의 공간에서 큰 푸리에 계수가 있으면 초평면의 어떤 평행이동에서 밀도가 늘어난다는 보조정리이다. 조각마다의 치우침 aⱼ 의 합이 0 이라는 것에서 |aⱼ| + aⱼ 가 큰 조각을 고르는 마지막 단계가 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합은 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]]의 것이고, 등차수열과 그 길이, 공차는 [[van-der-waerden-theorem|판데르바르던 정리]]의 것이다. 여기서는 등차수열을 그 항 전체의 집합과 같이 쓴다. 등차수열 $P$의 길이는 $|P|$이다.

$N$이 자연수이고 $A \subseteq \{1, \dots, N\}$에 세 항 등차수열이 없으며 $|A| = \delta N$, $0 < \delta \le 1$, $N \ge \frac{4}{\delta^2}$이라 하자. $L$과 $Q$가
$$
Q \ge \frac{103\,L}{\delta^2}, \qquad N \ge LQ
$$
인 자연수이면, 길이가 $L \le |P| \le 2L - 1$인 등차수열 $P \subseteq \{1, \dots, N\}$이 있어
$$
|A \cap P| \ge \Bigl( \delta + \frac{\delta^2}{16} \Bigr) |P|
$$
이다.
:::

:::english
We identify an arithmetic progression of integers with the set of its terms, so the length of a progression $P$ is $|P|$.

Let $N$ be a positive integer and let $A \subseteq \{1, \dots, N\}$ contain no three-term arithmetic progression. Let $|A| = \delta N$ with $0 < \delta \le 1$ and $N \ge \frac{4}{\delta^2}$. If $L$ and $Q$ are positive integers with
$$
Q \ge \frac{103\,L}{\delta^2}, \qquad N \ge LQ,
$$
then there is an arithmetic progression $P \subseteq \{1, \dots, N\}$ of length $L \le |P| \le 2L - 1$ such that
$$
|A \cap P| \ge \Bigl( \delta + \frac{\delta^2}{16} \Bigr) |P|.
$$
:::

## 직관

[[fourier-coefficient-of-progression-free-set|큰 푸리에 계수의 보조정리]]는 $A$가 어떤 파동 $\exp(-2\pi i n\theta)$와 강하게 어울린다고 말합니다. 파동이 거의 일정한 곳만 떼어 보면, 어울린다는 것은 그곳에 $A$의 원소가 평균보다 많거나 적다는 뜻이 됩니다.

파동이 거의 일정한 곳은 어디일까요? 이웃한 수로 옮겨 가면 파동은 $\theta$만큼 돌아갑니다. $\theta$가 크면 빨리 돕니다. 그런데 $q$칸씩 뛰면 $q\theta$만큼 돌고, $q\theta$가 정수에 아주 가까우면 거의 제자리입니다. 디리클레 근사 정리는 그런 $q$가 있다고 보장합니다. 그래서 $\{1, \dots, N\}$을 공차가 $q$인 짧은 등차수열로 나누면 각 조각에서 파동이 거의 상수입니다.

조각마다 "$A$의 원소의 개수 빼기 예상 개수"를 적으면, 그 절댓값의 합은 크고 그냥 더한 합은 $0$입니다. 그러면 모자란 조각이 있는 만큼 넘치는 조각도 있어야 합니다. 넘치는 조각 하나가 우리가 찾는 $P$입니다. 조각이 등차수열이므로 그 안에서 같은 문제를 다시 할 수 있다는 것이 중요합니다.

## 증명

:::idea
디리클레 근사 정리로 $q\theta$가 정수에 가까운 $q$를 잡고, $\{1, \dots, N\}$을 공차가 $q$이고 길이가 $L$ 이상 $2L - 1$ 이하인 등차수열로 나눈다. 조각마다 $f$의 합 $s_P$를 보고 $|s_P| + s_P$가 큰 조각을 고른다.
:::

:::hint
$|\exp(it) - 1| \le |t|$이다. 길이가 $2L - 1$ 이하인 조각에서 파동은 첫 항에서의 값과 얼마나 다를 수 있는가?
:::

:::hint
$\sum_P s_P = 0$이면 $\sum_P (|s_P| + s_P) = \sum_P |s_P|$이다.
:::

:::proof
$n \in \{1, \dots, N\}$에서 $f(n) = \chi_A(n) - \delta$라 하자. $f(n)$은 $1 - \delta$이거나 $-\delta$이므로 $|f(n)| \le 1$이다. [[fourier-coefficient-of-progression-free-set|세 항 등차수열이 없는 집합의 큰 푸리에 계수]]에 의해 $\sum_{n=1}^{N} f(n) = 0$이고, $e(n) = \exp(-2\pi i n\theta)$로 쓸 때
$$
\Bigl| \sum_{n=1}^{N} f(n)\,e(n) \Bigr| \ge \frac{\delta^2N}{4}
$$
인 실수 $\theta$가 있다.

**파동의 변화.** 모든 실수 $t$에서 $|\exp(it) - 1| \le |t|$이다. [[cosine-and-sine|코사인과 사인]]의 (1), (4)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
|\exp(it) - 1|^2 &= (\cos t - 1)^2 + (\sin t)^2 \\
&= 2 - 2\cos t = 4\Bigl(\sin\frac t2\Bigr)^2
\end{aligned}
$$
이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $\bigl|\sin\frac t2\bigr| \le \frac{|t|}{2}$이기 때문이다.

**나누기.** [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 (1)에 의해 $1 \le q \le Q$인 정수 $q$와 정수 $p$가 있어 $\eta = q\theta - p$가 $|\eta| \le \frac{1}{Q + 1}$을 만족한다. $c \in \{1, \dots, q\}$마다 $\{1, \dots, N\}$의 원소 가운데 $c$와 법 $q$로 합동인 것을 크기 순으로 늘어놓으면 $c, c + q, c + 2q, \dots$이고, $c + (L - 1)q \le Lq \le LQ \le N$이므로 $L$개 이상이다. 그 개수를 [[division-theorem|나눗셈 정리]]에 의해 $kL + \rho$($k \ge 1$, $0 \le \rho < L$)로 쓰고, 앞에서부터 $L$개씩 $k - 1$묶음을 만들고 남은 $L + \rho$개를 한 묶음으로 만든다. 각 묶음은 공차가 $q$이고 길이가 $L$ 이상 $2L - 1$ 이하인 등차수열이다. 모든 $c$에서 만든 묶음 전체를 $\mathscr{P}$라 하면, $\{1, \dots, N\}$은 서로소인 $P \in \mathscr{P}$들의 합집합이다.

**조각 위에서.** $P \in \mathscr{P}$의 첫 항을 $a$라 하자. $P$의 원소는 $a + qj$($0 \le j \le 2L - 2$) 꼴이고, $jq\theta = jp + j\eta$이며 $jp$는 정수이므로
$$
e(a + qj) = e(a)\exp(-2\pi i j\eta)
$$
이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (5)). $|e(a)| = 1$, $\pi < \frac{16}{5}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)), $Q \ge \frac{103L}{\delta^2}$이므로
$$
\begin{aligned}
|e(a + qj) - e(a)| &\le 2\pi j|\eta| \\
&\le \frac{4\pi L}{Q} \\
&\le \frac{64}{5} \cdot \frac{\delta^2}{103} \le \frac{\delta^2}{8}
\end{aligned}
$$
이다($64 \cdot 8 = 512 \le 515 = 5 \cdot 103$이다). $s_P = \sum_{n \in P} f(n)$으로 쓰면 $|f(n)| \le 1$이므로
$$
\begin{aligned}
\Bigl| \sum_{n \in P} f(n)\,e(n) \Bigr| &\le |e(a)\,s_P| + \frac{\delta^2}{8}|P| \\
&= |s_P| + \frac{\delta^2}{8}|P|
\end{aligned}
$$
이다.

**조각 고르기.** 모든 $P \in \mathscr{P}$에서 더하면 $\sum_P |P| = N$이므로
$$
\frac{\delta^2N}{4} \le \sum_{P \in \mathscr{P}} |s_P| + \frac{\delta^2N}{8}
$$
이고 $\sum_P |s_P| \ge \frac{\delta^2N}{8}$이다. $\sum_P s_P = \sum_{n=1}^{N} f(n) = 0$이므로
$$
\sum_{P \in \mathscr{P}} \bigl(|s_P| + s_P\bigr) \ge \sum_{P \in \mathscr{P}} \frac{\delta^2}{8}|P|
$$
이다. 따라서 $|s_P| + s_P \ge \frac{\delta^2}{8}|P|$인 $P \in \mathscr{P}$가 있다. 오른쪽이 양수이므로 $s_P > 0$이고, $2s_P \ge \frac{\delta^2}{8}|P|$이다. $s_P = |A \cap P| - \delta|P|$이므로 $|A \cap P| \ge \bigl(\delta + \frac{\delta^2}{16}\bigr)|P|$이다.
:::

## 예시와 반례

:::example[파동을 멈추게 하는 공차]
$\theta = \frac{3}{7} + \frac{1}{1000}$이라 합시다. 한 칸씩 가면 파동은 매번 원의 $0.43$바퀴쯤 돌아 전혀 일정하지 않습니다. $q = 7$이면 $q\theta = 3.007$이므로 일곱 칸을 뛸 때마다 $0.007$바퀴만 움직입니다. 공차가 $7$인 등차수열을 열 항 따라가도 파동은 $0.063$바퀴만 돕니다.
:::

:::example[L = 1 과 밀도가 1 에 가까울 때]
$L = 1$이면 $P$는 원소가 하나인 등차수열이고, 그 위의 밀도는 $0$이나 $1$입니다. 그래서 결론은 $P$의 원소가 $A$에 있다는 것과 $\delta + \frac{\delta^2}{16} \le 1$이라는 것이 됩니다. $\delta$가 $1$에 아주 가까우면 이 부등식이 깨지므로, 그런 $\delta$에서는 보조정리의 가정을 모두 만족하는 $A$가 없습니다. 예컨대 $\delta = 1$이면 $A = \{1, \dots, N\}$이고 $N \ge 4$이므로 $A$에 세 항 등차수열이 있습니다. $L$이 클수록 같은 밀도 증가가 더 긴 등차수열에서 일어나므로 쓸모가 있습니다.
:::

:::counterexample[등차수열이 있는 집합]
세 항 등차수열이 없다는 가정을 빼면 결론은 거짓입니다. $A = \{1, \dots, N\}$이면 $\delta = 1$이고 모든 $P$에서 $|A \cap P| = |P|$이므로 밀도가 늘어나는 조각이 없습니다.
:::

## 확인 질문

:::check[조각의 길이를 꼭 $L$로 맞추지 않고 $2L - 1$까지 허용한 까닭은 무엇인가요?]
합동인 수의 개수가 $L$의 배수가 아닐 수 있기 때문입니다. 남은 것을 따로 떼면 길이가 $L$보다 짧은 조각이 생깁니다. 마지막 조각에 붙이면 모든 조각이 $L$ 이상이 되고, 파동의 변화는 많아야 두 배가 됩니다.
:::

:::check[조각마다의 $|s_P|$가 크다는 것만으로는 왜 부족한가요?]
$s_P$가 큰 음수일 수 있습니다. 그런 조각에서는 $A$의 밀도가 오히려 낮습니다. 합 $\sum_P s_P$가 $0$이라는 사실이 음수 쪽과 양수 쪽의 크기를 같게 만들어 양수인 조각이 있음을 보장합니다.
:::
