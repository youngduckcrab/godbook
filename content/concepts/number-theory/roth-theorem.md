---
title: 로스 정리
title_en: Roth's Theorem on Three-Term Arithmetic Progressions
aliases: [로스의 정리, 세 항 등차수열에 관한 로스 정리, 등차수열에 관한 로스 정리, Roth's theorem, Roth's theorem on arithmetic progressions]
kind: theorem
field: number-theory
msc: ["11B25", "11B30", "11P55"]
level: undergrad
summary: 양수 δ 를 정하면, 충분히 큰 N 에서 1 부터 N 까지의 정수 가운데 δN 개 이상을 고른 집합에는 언제나 세 항 등차수열이 있다. 밀도 증가를 되풀이해 증명하고, 세 항 등차수열이 없는 집합의 크기가 22N/ln ln N 이하라는 상한을 얻는다.
requires: [three-term-progression-free-sets, density-increment-on-a-progression, van-der-waerden-theorem, floor-function, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-power-series, real-power, limit-of-sequence, order-properties-of-reals, mathematical-induction]
proof: full
sources:
  - ref: zhang-roth-type-theorems
    loc: "3.2. Roth's Theorem and the Relative Version in the Primes, Theorem 3.5 와 Remark (1)과 상한의 표, p. 4; 3.1. Early Motivation, p. 3"
    checked: original
    note: "가장 큰 크기를 N 으로 나눈 수가 1/log log N 의 상수배 이하라고 적고, 따라서 0 으로 간다고 적는다. 증명은 싣지 않는다. (2)가 이 어림이고 상수 22 와 (1)의 문턱은 여기서 계산한 것이다. 표에는 2021년과 2023년의 상한이 연도와 이름과 함께 있고, 역사와 맥락의 뒷부분이 그것을 따른다. 반례 '다른 방정식 x + y = z'는 Remark (1)이 두 원소의 체 위의 공간에서 드는 예와 같은 발상이고, 예시 '색칠에서 얻는 등차수열'은 3.1절이 밀도에 대한 정리에서 색칠에 대한 정리가 나온다고 적는 것과 같은 발상이다."
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, pp. 6–7"
    checked: original
    note: "세 원소의 체 위의 공간에서 밀도 증가를 되풀이하는 증명을 싣는다. 여기서는 같은 반복을 정수의 등차수열 위에서 한다. 6쪽에 에르되시와 투란의 물음부터 부르갱까지의 상한의 역사가 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합과 $\mathrm{r}_{\mathrm{AP}}(N)$은 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]], 등차수열과 그 길이는 [[van-der-waerden-theorem|판데르바르던 정리]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

1. (로스 정리) $0 < \delta \le 1$이 실수이고 $N$이
   $$
   N \ge \Bigl( \frac{21}{\delta} \Bigr)^{6 \cdot 3^{17/\delta}}
   $$
   인 자연수라 하자. $A \subseteq \{1, \dots, N\}$이고 $|A| \ge \delta N$이면, 길이가 $3$인 등차수열로서 모든 항이 $A$에 있는 것이 있다.
2. (크기의 상한) $N \ge 3$이면 $\ln \ln N > 0$이고
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \le \frac{22\,N}{\ln \ln N}
   $$
   이다.
3. (밀도의 극한) $N$번째 항이 $\frac{\mathrm{r}_{\mathrm{AP}}(N)}{N}$인 수열은 $0$으로 [[limit-of-sequence|수렴]]한다. 따라서 $A \subseteq \mathbb{N}$이고, 어떤 실수 $\delta > 0$이 있어 $|A \cap \{1, \dots, N\}| \ge \delta N$인 자연수 $N$이 한없이 많으면, $A$에 길이 $3$인 등차수열의 항이 모두 들어 있다.
:::

:::english
Here $\mathrm{r}_{\mathrm{AP}}(N)$ is the largest size of a subset of $\{1, \dots, N\}$ without three-term arithmetic progressions.

1. (Roth's theorem) Let $0 < \delta \le 1$ be a real number and $N$ a positive integer with
   $$
   N \ge \Bigl( \frac{21}{\delta} \Bigr)^{6 \cdot 3^{17/\delta}}.
   $$
   If $A \subseteq \{1, \dots, N\}$ and $|A| \ge \delta N$, then $A$ contains all the terms of some arithmetic progression of length $3$.
2. (Upper bound for the size) If $N \ge 3$, then $\ln \ln N > 0$ and
   $$
   \mathrm{r}_{\mathrm{AP}}(N) \le \frac{22\,N}{\ln \ln N}.
   $$
3. (Limit of densities) The sequence whose $N$th term is $\frac{\mathrm{r}_{\mathrm{AP}}(N)}{N}$ converges to $0$. Consequently, if $A \subseteq \mathbb{N}$ and there is a real number $\delta > 0$ with $|A \cap \{1, \dots, N\}| \ge \delta N$ for infinitely many positive integers $N$, then $A$ contains all the terms of some arithmetic progression of length $3$.
:::

## 직관

판데르바르던 정리는 정수를 유한 개의 색으로 칠하면 어떤 색에는 등차수열이 있다고 말합니다. 어느 색인지는 알려 주지 않습니다. 로스 정리는 길이가 $3$일 때 답을 줍니다. 원소가 일정한 비율 이상인 색이라면 어느 것이든 됩니다.

증명은 한 가지 일을 되풀이합니다. 집합에 등차수열이 없으면 어떤 긴 등차수열 위에서 밀도가 $\delta$에서 $\delta + \frac{\delta^2}{16}$로 늘어납니다. 그 등차수열을 $1, 2, 3, \dots$으로 다시 번호 붙이면 같은 종류의 문제가 되고, 등차수열이 없다는 성질도 그대로입니다. 그래서 또 늘립니다. 그런데 밀도는 $1$을 넘을 수 없습니다. 언젠가는 막히고, 막혔다는 것은 처음 집합에 등차수열이 있었다는 뜻입니다.

몇 번이나 되풀이할까요? $\delta$ 대신 $\frac1\delta$를 보면 한 번에 거의 일정한 양인 $\frac{1}{17}$ 이상이 줄어듭니다. 그러니 $\frac{17}{\delta}$번 안에 끝납니다. 그 대가로 한 번마다 길이가 줄어드는데, $N$이 $N^{1/3}$보다 더 작아지지는 않습니다. 세제곱근을 $\frac{17}{\delta}$번 취해도 충분히 큰 수가 남으려면 $N$이 지수를 두 번 쌓은 크기여야 하고, 거꾸로 풀면 $\delta$는 $\frac{1}{\ln \ln N}$ 정도까지 작아질 수 있습니다.

## 증명

:::idea
[[density-increment-on-a-progression|등차수열 위에서의 밀도 증가]]를 $L$이 $N^{1/3}$ 이상이 되게 쓴다. 한 번 쓸 때마다 밀도의 역수가 $\frac{1}{17}$ 이상 줄어들므로, 정해진 횟수 안에 밀도가 $1$을 넘는 모순이 생긴다.
:::

:::hint
$\delta' \ge \delta + \frac{\delta^2}{16}$이면 $\frac{1}{\delta'} \le \frac{1}{\delta} - \frac{1}{16 + \delta}$이다.
:::

:::hint
$L = \bigl\lfloor \delta\sqrt{N/104} \bigr\rfloor$로 두고 $Q$를 $\frac{103L}{\delta^2}$ 이상인 가장 작은 정수로 둔다. $LQ \le N$인가?
:::

:::hint
(2)는 (1)의 대우에 $\ln$을 두 번 취한다. $\delta$를 모르는 채로 $\frac1\delta$를 $\ln\ln N$으로 눌러야 하므로, $\ln\ln\frac{21}{\delta}$을 $\frac1\delta$의 일차식으로 어림한다.
:::

:::proof
**한 단계.** $0 < \delta \le 1$이고 $N \ge \bigl(\frac{21}{\delta}\bigr)^6$이며 $A \subseteq \{1, \dots, N\}$에 세 항 등차수열이 없고 $|A| = \delta N$이라 하자. 그러면 자연수 $N' \ge N^{1/3}$과 세 항 등차수열이 없는 $A' \subseteq \{1, \dots, N'\}$이 있어, $|A'| = \delta'N'$으로 쓸 때 $\delta' > 0$이고 $\frac{1}{\delta'} \le \frac1\delta - \frac{1}{17}$이다.

$N \ge \frac{4}{\delta^2}$은 분명하다. $w = \delta\sqrt{N}$이라 하면 $w \ge \delta\bigl(\frac{21}{\delta}\bigr)^3 \ge 21$이다. $L = \bigl\lfloor \delta\sqrt{N/104} \bigr\rfloor$로 두자([[floor-function|바닥 함수]]). $104 < 10.2^2 = 104.04$이므로 $L > \frac{w}{10.2} - 1$이고, $w \ge 21$이면 $w\bigl(\frac{1}{10.2} - \frac{1}{21}\bigr) = \frac{10.8\,w}{214.2} \ge \frac{226.8}{214.2} > 1$이므로 $L > \frac{w}{21} \ge 1$이다. 또 $N^{1/6} \ge \frac{21}{\delta}$이므로
$$
\frac{w}{21} = \frac{\delta}{21}N^{1/6} \cdot N^{1/3} \ge N^{1/3}
$$
이다. $Q$를 $\frac{103L}{\delta^2}$ 이상인 가장 작은 정수라 하면, $\frac{L}{\delta^2} \ge 1$이므로 $Q < \frac{103L}{\delta^2} + 1 \le \frac{104L}{\delta^2}$이고
$$
LQ \le \frac{104L^2}{\delta^2} \le N
$$
이다. 등차수열 위에서의 밀도 증가에 의해 길이가 $L$ 이상인 등차수열 $P \subseteq \{1, \dots, N\}$이 있어 $|A \cap P| \ge \bigl(\delta + \frac{\delta^2}{16}\bigr)|P|$이다. $N' = |P|$로 두고 $P = \{a + qj : 1 \le j \le N'\}$, $q \ge 1$로 쓰자. $A' = \{j \in \{1, \dots, N'\} : a + qj \in A\}$에는 세 항 등차수열이 없고(세 항 등차수열이 없는 집합의 (2)의 (i)과 (iv)) $|A'| = |A \cap P|$이다. $N' \ge L \ge N^{1/3}$이고
$$
\begin{aligned}
\frac{1}{\delta'} &\le \frac{16}{\delta(16 + \delta)} \\
&= \frac1\delta - \frac{1}{16 + \delta} \le \frac1\delta - \frac{1}{17}
\end{aligned}
$$
이다.

**(1)** $|A| \ge \delta N$인 $A$에 세 항 등차수열이 없다고 하자. $\delta$를 $\frac{|A|}{N}$으로 바꾸면 $\delta$는 줄지 않고 $1$ 이하이며 문턱 $\bigl(\frac{21}{\delta}\bigr)^{6 \cdot 3^{17/\delta}}$은 커지지 않으므로, $|A| = \delta N$이라 해도 된다.

$J = \bigl\lfloor 17\bigl(\frac1\delta - 1\bigr) \bigr\rfloor + 1$이라 하자. $J \ge 1$이다. $0 \le j \le J$인 정수 $j$마다, 자연수 $N_j \ge N^{3^{-j}}$과 세 항 등차수열이 없는 $A_j \subseteq \{1, \dots, N_j\}$가 있어 $|A_j| = \delta_jN_j$, $\delta_j > 0$이고
$$
\frac{1}{\delta_j} \le \frac1\delta - \frac{j}{17}
$$
임을 $j$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $j = 0$이면 $N_0 = N$, $A_0 = A$이다. $j < J$에서 성립한다고 하자. $j \le J - 1 \le 17\bigl(\frac1\delta - 1\bigr) < \frac{17}{\delta}$이므로
$$
\begin{aligned}
N_j &\ge N^{3^{-j}} \ge \Bigl(\frac{21}{\delta}\Bigr)^{6 \cdot 3^{17/\delta - j}} \\
&\ge \Bigl(\frac{21}{\delta}\Bigr)^{6} \ge \Bigl(\frac{21}{\delta_j}\Bigr)^{6}
\end{aligned}
$$
이다. $\delta_j = \frac{|A_j|}{N_j} \le 1$이므로 $N_j$, $A_j$, $\delta_j$에 한 단계를 쓸 수 있고, 얻은 것을 $N_{j+1}$, $A_{j+1}$, $\delta_{j+1}$로 둔다. $N_{j+1} \ge N_j^{1/3} \ge N^{3^{-(j+1)}}$이다.

$j = J$이면 $J > 17\bigl(\frac1\delta - 1\bigr)$이므로 $\frac{1}{\delta_J} \le \frac1\delta - \frac{J}{17} < 1$이고 $\delta_J > 1$이다. 이것은 $|A_J| \le N_J$에 어긋난다. 따라서 $A$에는 자명하지 않은 해가 있고, 세 항 등차수열이 없는 집합의 (1)에 의해 길이 $3$인 등차수열의 항이 모두 $A$에 있다.

**(2)** *로그의 어림.* [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해
$$
\begin{aligned}
\exp(0.7) &\ge 1 + 0.7 + \frac{0.7^2}{2} + \frac{0.7^3}{6} > 2, \\
\exp(1.1) &\ge \sum_{k=0}^{5} \frac{1.1^k}{k!} > 3
\end{aligned}
$$
이다. 두 합은 각각 $2.0021\ldots$과 $3.0012\ldots$이다. $e < 3$이므로(양수의 실수 거듭제곱의 (8)) $\ln 2 < 0.7$, $1 < \ln 3 < 1.1$이다. $t > 0$이면 $\ln t \le t - 1$이다(자연로그의 (6)). 이로부터 $\ln 6 < 1.8$이고, $9 < 21 < 27$에서 $2 < \ln 21 < 3.3$이며, $\ln \ln 21 < \ln 3 + \ln 1.1 < 1.1 + 0.1 = 1.2$이다.

$N \ge 3$이면 $\ln N \ge \ln 3 > 1$이므로 $\ln \ln N > 0$이다. $\mathrm{r}_{\mathrm{AP}}(N) = \delta N$이라 하면 $0 < \delta \le 1$이고, 원소가 $\delta N$개이고 세 항 등차수열이 없는 집합이 있으므로 (1)에 의해 $N < \bigl(\frac{21}{\delta}\bigr)^{6 \cdot 3^{17/\delta}}$이다. $x = \frac1\delta \ge 1$로 쓰고 $\ln$을 두 번 취하면([[laws-of-logarithm|로그의 성질]]의 (1), 양수의 실수 거듭제곱의 (4)의 (i))
$$
\ln \ln N < \ln 6 + 17x \ln 3 + \ln \ln(21x)
$$
이다. $\ln(21x) = \ln 21 \cdot \bigl(1 + \frac{\ln x}{\ln 21}\bigr)$이므로
$$
\begin{aligned}
\ln \ln(21x) &\le \ln \ln 21 + \frac{\ln x}{\ln 21} \\
&\le 1.2 + \frac{x - 1}{2}
\end{aligned}
$$
이다. 합하면
$$
\begin{aligned}
\ln \ln N &< 1.8 + 18.7x + 1.2 + \frac{x - 1}{2} \\
&= 19.2x + 2.5 \le 22x
\end{aligned}
$$
이다. 마지막 부등호는 $x \ge 1$에서 $2.5 \le 2.8x$이기 때문이다. 따라서 $\delta = \frac1x \le \frac{22}{\ln \ln N}$이다.

**(3)** $0 < \varepsilon \le 1$이라 하자. $N \ge \bigl(\frac{21}{\varepsilon}\bigr)^{6 \cdot 3^{17/\varepsilon}}$이면 (1)에 의해 세 항 등차수열이 없는 $\{1, \dots, N\}$의 부분집합은 원소가 $\varepsilon N$개보다 적으므로 $0 \le \frac{\mathrm{r}_{\mathrm{AP}}(N)}{N} < \varepsilon$이다. 이것이 수렴의 뜻이다. $A$와 $\delta$가 둘째 문장과 같다고 하자. $\delta \le 1$이다. $|A \cap \{1, \dots, N\}| \ge \delta N$인 $N$이 한없이 많으므로 그 가운데 (1)의 문턱 이상인 것이 있고, 그 $N$에서 (1)을 $A \cap \{1, \dots, N\}$에 쓴다.
:::

## 예시와 반례

:::example[색칠에서 얻는 등차수열]
$\{1, \dots, N\}$을 $k$가지 색으로 칠하면 원소가 $\frac Nk$개 이상인 색이 있습니다. $N$이 (1)의 $\delta = \frac1k$에서의 문턱 이상이면 그 색에 길이 $3$인 등차수열이 있습니다. 길이가 $3$인 경우의 판데르바르던 정리를 다시 얻은 것이고, 게다가 어느 색인지도 알게 됩니다. 가장 많이 쓰인 색이면 됩니다.
:::

:::counterexample[원소가 한없이 많은 것만으로는 부족하다]
$\{1, 2, 4, 8, \dots\}$은 무한집합이지만 세 항 등차수열이 없습니다. $\{1, \dots, N\}$에 들어 있는 원소가 $\lfloor \log_2 N \rfloor + 1$개뿐이어서 어떤 $\delta > 0$을 잡아도 큰 $N$에서 (3)의 조건이 깨집니다.
:::

:::counterexample[다른 방정식 x + y = z]
홀수 전체의 집합은 $N$이 자연수일 때 $\{1, \dots, N\}$에 원소가 $\frac N2$개 이상 있습니다. 그런데 홀수 둘의 합은 짝수이므로 이 집합 안에는 $x + y = z$의 해가 하나도 없습니다. $x + y = 2z$는 집합 전체를 옮겨도 해가 유지되는데 $x + y = z$는 그렇지 않습니다. 증명에서 등차수열 $P$ 위의 집합을 다시 $\{1, \dots, N'\}$으로 옮긴 단계가 이 방정식에서는 통하지 않습니다.
:::

:::example[상한이 뜻을 갖는 크기]
$\mathrm{r}_{\mathrm{AP}}(N) \le N$은 언제나 성립하므로 (2)가 새로운 정보를 주는 것은 $\ln \ln N > 22$일 때, 곧 $N > \exp(\exp(22))$일 때입니다. 이 수는 십진법으로 적으면 자릿수가 $15$억 개를 넘습니다. 작은 $N$에서는 실제 값이 훨씬 작습니다. 예컨대 $\mathrm{r}_{\mathrm{AP}}(8) = 4$입니다.
:::

## 역사와 맥락

이 문제는 1936년에 에르되시와 투란이 처음 물었고 로스가 $\frac{N}{\log\log N}$의 상수배라는 상한을 얻었습니다. 히스브라운과 세메레디가 각각 어떤 $c > 0$에 대하여 $\frac{N}{(\log N)^c}$의 상수배로, 이어서 부르갱이 더 낮추었습니다(Green의 글 4절). Zhang의 개관의 표에 따르면, 2021년에 블룸(Bloom)과 시사스크(Sisask)가 어떤 $c > 0$에 대하여 $\frac{N}{(\log N)^{1 + c}}$ 꼴의 상한을, 2023년에 켈리(Kelley)와 메카(Meka)가 어떤 $c > 0$에 대하여 $N\exp\bigl(-c(\log N)^{1/12}\bigr)$ 꼴의 상한을 얻었고, 같은 해에 블룸과 시사스크가 $\log N$의 지수 $\frac{1}{12}$을 $\frac19$로 높였습니다.

## 확인 질문

:::check[$\delta = 1$이면 (1)은 무엇을 말하고, 문턱은 얼마나 헤픈가요?]
$A = \{1, \dots, N\}$이고 $N \ge 3$이기만 하면 $1, 2, 3$이 있습니다. (1)의 문턱은 $21^{6 \cdot 3^{17}}$입니다. 이 문턱은 증명의 반복 횟수를 모든 $\delta$에서 한 식으로 누른 것이어서 작은 경우에 맞추어져 있지 않습니다.
:::

:::check[한 단계의 결론에서 $\frac{1}{\delta'}$을 쓰는 까닭은 무엇인가요?]
밀도의 증가량 $\frac{\delta^2}{16}$은 $\delta$에 따라 달라져 횟수를 세기 어렵습니다. 역수로 바꾸면 줄어드는 양이 $\delta$에 상관없이 $\frac{1}{17}$ 이상이므로, 시작값 $\frac1\delta$만 보면 횟수의 상한이 바로 나옵니다.
:::
