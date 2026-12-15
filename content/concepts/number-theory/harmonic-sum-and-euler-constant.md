---
title: 조화수와 오일러–마스케로니 상수
title_en: Harmonic Numbers and the Euler–Mascheroni Constant
aliases: [오일러 상수, 오일러–마스케로니 상수, 조화수의 어림, Euler–Mascheroni constant, Euler's constant, harmonic numbers]
kind: theorem
field: number-theory
msc: ["11Y60"]
level: undergrad
summary: 리만 적분 강의의 오일러–마스케로니 상수, 곧 k = 1 부터 n 까지의 k⁻¹ 의 합(n번째 조화수)에서 ln n 을 뺀 수열의 극한을 γ_E 로 쓰고, 모든 자연수 n 에서 n번째 조화수가 ln n + γ_E 보다 크고 ln n + γ_E + 1/n 보다 작다는 것을 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, limits-preserve-inequalities, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, integrals-with-logarithm-and-exponential]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.4절(5.4.3 소절 Exercises) 연습문제 5.4.6 과 그 각주 (p.212)
    checked: original
    note: "출처 연습문제 5.4.6 a) 는 n ≥ 2 에서 Σ_{k=2}^{n} 1/k ≤ ln(n) ≤ Σ_{k=1}^{n−1} 1/k 를, b) 는 극한 γ := lim_{n→∞} (Σ_{k=1}^{n} 1/k − ln(n)) 이 있음을 보이게 하고, 이 상수를 오일러–마스케로니 상수라 부르며 유리수인지 알려져 있지 않고 근삿값이 γ ≈ 0.5772 라고 적는다(p.212). 각주는 이름이 레온하르트 오일러(1707–1783)와 로렌초 마스케로니(1750–1800)에서 왔다고 적는다. 이 책에서 이 상수가 나오는 곳은 이 연습문제뿐이고, 색인의 'Euler–Mascheroni constant' 도 p.212 만 가리킨다(검색어 'Mascheroni', 'Euler', '𝛾'). a) 와 b) 는 리만 적분 강의의 로그와 지수로 구하는 적분 (5)(6)이 증명했고 이 항목은 그것을 인용한다. 이 항목의 (2)의 어림과 (3)의 수열은 출처의 연습문제에 없는 것이고, 증명은 그 (5)의 한 걸음 부등식과 망원 꼴의 비교로 이 사이트가 쓴 것이다. 출처의 글자 γ 에 이 강의는 아래첨자 E 를 붙인다. 예시 'n = 10 으로 끼운 상수'가 끼우는 수는 출처가 근삿값 γ ≈ 0.5772 를 적는 그 상수이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Σd(n) 어림(N ≤ 3000), Σ_{n≤12} μ(n)/n, Lebl 의 Mascheroni 검색 재확인."
added: 2026-12-15
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 실수의 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 수열, 단조감소, 수렴과 기호 $\lim_{n \to \infty}$는 [[sequence|수열]], [[limit-of-sequence|수열의 극한]], [[limit-is-unique|극한의 유일성]]의 것이다.

**조화수.** 자연수 $n$에 대하여 실수 $\sum_{k=1}^{n} k^{-1}$을 $n$번째 **조화수**(harmonic number)라 한다.

**오일러–마스케로니 상수.** [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (6)에 의해, $n$번째 항이 $\sum_{k=1}^{n} k^{-1} - \ln n$인 수열은 단조감소이고 수렴하며, 그 항목은 이 극한을 **오일러–마스케로니 상수**(Euler–Mascheroni constant)라 부른다. 이 강의에서는 이 극한을 $\gamma_E$로 쓴다. 곧
$$
\gamma_E = \lim_{n \to \infty} \Bigl( \sum_{k=1}^{n} k^{-1} - \ln n \Bigr)
$$
이다. 글자 $\gamma$에는 늘 아래첨자 $E$를 붙인다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (범위) $1 - \ln 2 \le \gamma_E \le \tfrac{3}{2} - \ln 2$이고 $0 < \gamma_E < 1$이다.
2. (조화수의 어림)
   $$
   0 < \sum_{k=1}^{n} k^{-1} - \ln n - \gamma_E < n^{-1}
   $$
   이다. 곧
   $$
   \begin{aligned}
   \ln n + \gamma_E &< \sum_{k=1}^{n} k^{-1} \\
   &< \ln n + \gamma_E + n^{-1}
   \end{aligned}
   $$
   이다.
3. (아래에서 다가가는 수열) $n$번째 항이 $\sum_{k=1}^{n} k^{-1} - \ln n - n^{-1}$인 수열은 모든 $n$에서 $(n + 1)$번째 항이 $n$번째 항보다 크고, $\gamma_E$로 수렴한다.
:::

:::english
Arithmetic of reals is as in the entry on the arithmetic of real numbers, and the order is as in the entries on the order of the reals and on properties of the order of the reals. The natural logarithm $\ln$ is as in the entry on the natural logarithm, finite sums of reals $\sum_{k=1}^{n}$ are as in the entry on finite sums of reals, and sequences, monotone decreasing sequences, convergence and the symbol $\lim_{n \to \infty}$ are as in the entries on sequences, on limits of sequences, and on the uniqueness of limits.

**Harmonic numbers.** For a natural number $n$, the real number $\sum_{k=1}^{n} k^{-1}$ is called the $n$th **harmonic number**.

**The Euler–Mascheroni constant.** By (6) of the entry on integrals computed with the logarithm and the exponential, the sequence whose $n$th term is $\sum_{k=1}^{n} k^{-1} - \ln n$ is monotone decreasing and convergent, and that entry calls its limit the **Euler–Mascheroni constant**. In this course we denote this limit by $\gamma_E$, that is,
$$
\gamma_E = \lim_{n \to \infty} \Bigl( \sum_{k=1}^{n} k^{-1} - \ln n \Bigr).
$$
The letter $\gamma$ always carries the subscript $E$.

The following hold. Below, $n$ is a natural number.

1. (Range) $1 - \ln 2 \le \gamma_E \le \tfrac{3}{2} - \ln 2$ and $0 < \gamma_E < 1$.
2. (Bounds for harmonic numbers)
   $$
   0 < \sum_{k=1}^{n} k^{-1} - \ln n - \gamma_E < n^{-1}.
   $$
   That is,
   $$
   \begin{aligned}
   \ln n + \gamma_E &< \sum_{k=1}^{n} k^{-1} \\
   &< \ln n + \gamma_E + n^{-1}.
   \end{aligned}
   $$
3. (A sequence approaching from below) The sequence whose $n$th term is $\sum_{k=1}^{n} k^{-1} - \ln n - n^{-1}$ has its $(n + 1)$th term greater than its $n$th term for every $n$, and it converges to $\gamma_E$.
:::

## 직관

$n$번째 조화수는 높이가 $1, \tfrac12, \dots, \tfrac1n$인 폭 $1$의 막대 $n$개의 넓이이고, $\ln n$은 곡선 $y = t^{-1}$ 아래 $1$부터 $n$까지의 넓이입니다. 막대가 곡선 위로 삐져나온 조각들의 넓이를 모은 것이 둘의 차이고, $n$이 커질수록 조각이 하나씩 더 붙지만 그 조각은 점점 얇아져 합이 $\gamma_E$로 모입니다.

(2)는 "아직 붙지 않은 조각들이 모두 합쳐도 $n^{-1}$보다 작다"는 뜻입니다. $m$번째 조각은 $m^{-1} - (m + 1)^{-1}$보다 작고, 이 차들은 이어서 더하면 가운데가 모두 지워져 $n$번째 뒤의 것이 모두 합쳐도 $n^{-1}$에 미치지 못합니다. 그래서 조화수는 $\ln n + \gamma_E$보다 조금 크고, 그 차이는 $n^{-1}$보다 작습니다.

(3)의 수열은 $\gamma_E$로 위에서 내려오는 수열에서 $n^{-1}$을 뺀 것으로, 이번에는 아래에서 올라옵니다. 두 수열이 $\gamma_E$를 양쪽에서 끼우고 그 틈이 $n^{-1}$이라는 것이 (2)입니다.

## 증명

:::idea
$a_n = \sum_{k=1}^{n} k^{-1} - \ln n$의 이웃한 두 항의 차가 $0$과 $n^{-1} - (n+1)^{-1}$ 사이에 있다는 것이 전부입니다. 그러면 $a_n$은 줄어들고 $a_n - n^{-1}$은 늘어나며, 둘 다 $\gamma_E$로 가므로 $\gamma_E$는 그 사이에 있습니다.
:::

:::hint
$a_m - a_{m+1}$을 로그의 차와 $(m+1)^{-1}$로 쓰고 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)의 마지막 문장을 쓰십시오.
:::

:::hint
늘어나는 수열의 항은 그 극한 이하이고, 줄어드는 수열의 항은 그 극한 이상입니다.
:::

:::proof
(적분)은 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 번호이고, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 이 증명에서 자연수 $m$마다 $a_m = \sum_{k=1}^{m} k^{-1} - \ln m$, $b_m = a_m - m^{-1}$으로 쓰고, $(a_m)$과 $(b_m)$은 이 값으로 정한 수열이다([[sequence|수열]]의 (1)). 정의에 의해 $(a_m)$은 $\gamma_E$로 수렴한다.

**(1)** (적분)의 (6)이 이 극한에 대해 진술하는 두 부등식이 바로 이것이다.

**한 걸음의 차.** $m$을 자연수라 하자. [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 $\sum_{k=1}^{m+1} k^{-1} = \sum_{k=1}^{m} k^{-1} + (m + 1)^{-1}$이므로, (K1)–(K3)과 뺄셈의 정의에 의해
$$
\begin{aligned}
a_m - a_{m+1} &= \bigl(\ln(m + 1) - \ln m\bigr) \\
&\quad - (m + 1)^{-1}
\end{aligned}
$$
이다. (적분)의 (5)의 마지막 문장에 의해 $(m + 1)^{-1} < \ln(m + 1) - \ln m < m^{-1}$이므로, 세 수에서 $(m + 1)^{-1}$을 빼면(순서의 (2)의 (ii))
$$
0 < a_m - a_{m+1} < m^{-1} - (m + 1)^{-1}
$$
이다. 이것을 (가)라 하자.

**(3)** 자연수 $m$에서
$$
\begin{aligned}
b_{m+1} - b_m &= \bigl(m^{-1} - (m + 1)^{-1}\bigr) \\
&\quad - (a_m - a_{m+1})
\end{aligned}
$$
이고((K1)–(K3)), (가)의 오른쪽 부등식과 순서의 (3)의 (i)에 의해 이 수는 양수이다. 따라서 $b_m < b_{m+1}$이다. [[basic-limits|기본적인 극한]]의 (2)에 의해 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 $(b_m)$은 $\gamma_E - 0 = \gamma_E$로 수렴한다.

**(2)** $n$을 자연수라 하자.

왼쪽 부등식. (가)의 왼쪽 부등식에 의해 모든 자연수 $m$에서 $a_{m+1} < a_m$이므로 $(a_m)$은 단조감소이고, [[sequence|수열]]의 (4)에 의해 $n + 1 \le m$인 모든 자연수 $m$에서 $a_m \le a_{n+1}$이다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)(어떤 번호 이상에서 성립하는 꼴)에 의해 $\gamma_E \le a_{n+1}$이고, (가)를 $m = n$에 쓰면 $a_{n+1} < a_n$이므로 순서의 (1)의 (v)에 의해 $\gamma_E < a_n$이다. 순서의 (3)의 (i)에 의해 $0 < a_n - \gamma_E$이다.

오른쪽 부등식. (3)에 의해 $(b_m)$은 단조증가이므로 수열의 (4)에 의해 $n + 1 \le m$인 모든 자연수 $m$에서 $b_{n+1} \le b_m$이고, 극한과 부등식의 (3)에 의해 $b_{n+1} \le \gamma_E$이다. (3)에 의해 $b_n < b_{n+1}$이므로 순서의 (1)의 (v)에 의해 $b_n < \gamma_E$, 곧 $a_n - n^{-1} < \gamma_E$이다. 양변에 $n^{-1} - \gamma_E$를 더하면(순서의 (2)의 (ii)) $a_n - \gamma_E < n^{-1}$이다.

"곧" 뒤의 꼴은 두 부등식의 세 수에 $\ln n + \gamma_E$를 더한 것이다(순서의 (2)의 (ii)).
:::

## 예시와 반례

:::example[n = 10 으로 끼운 상수]
$10$번째 조화수는
$$
\sum_{k=1}^{10} k^{-1} = \frac{7381}{2520}
$$
입니다. $\ln 10 \approx 2.302585$로 계산하면 $\sum_{k=1}^{10} k^{-1} - \ln 10 \approx 0.626383$이므로, (2)를 $n = 10$에 쓰면
$$
0.526383 < \gamma_E < 0.626383
$$
쯤입니다($\ln 10$의 근삿값을 쓴 계산이라 끝자리는 어림입니다). $n = 100$이면 같은 계산으로 폭이 $0.01$인 구간 $0.5722 < \gamma_E < 0.5823$쯤이 나옵니다.
:::

:::example[n = 1 과 n = 2]
$n = 1$이면 조화수는 $1$이고 $\ln 1 = 0$이므로 (2)는 $0 < 1 - \gamma_E < 1$, 곧 $0 < \gamma_E < 1$입니다. $n = 2$이면 조화수는 $\tfrac32$이므로 (2)는 $\tfrac12 - \ln 2 < \gamma_E < \tfrac32 - \ln 2$입니다. (3)의 수열의 첫 두 항은 $1 - 0 - 1 = 0$과 $\tfrac32 - \ln 2 - \tfrac12 = 1 - \ln 2$이고, [[natural-logarithm|자연로그]]의 (6)의 $\ln 2 < 1$에 의해 둘째 항이 더 큽니다.
:::

## 역사와 맥락

Lebl 은 이 상수를 연습문제로 다루며, 유리수인지 알려져 있지 않고 근삿값이 $0.5772$라고 적습니다. 이름은 스위스 수학자 레온하르트 오일러(1707–1783)와 이탈리아 수학자 로렌초 마스케로니(1750–1800)에서 왔다고 각주에 적습니다.

## 확인 질문

:::check[$n = 4$에서 (2)가 주는 $\gamma_E$의 범위는?]
$4$번째 조화수는 $1 + \tfrac12 + \tfrac13 + \tfrac14 = \tfrac{25}{12}$이고 $\ln 4 = 2 \ln 2$입니다([[laws-of-logarithm|로그의 성질]]의 (3)). 따라서 $\tfrac{25}{12} - 2\ln 2 - \tfrac14 < \gamma_E < \tfrac{25}{12} - 2 \ln 2$, 곧 $\tfrac{11}{6} - 2 \ln 2 < \gamma_E < \tfrac{25}{12} - 2 \ln 2$입니다.
:::

:::check[$1000$번째 조화수와 $\ln 1000 + \gamma_E$의 차는 어느 범위에 있습니까?]
(2)를 $n = 1000$에 쓰면 차 $\sum_{k=1}^{1000} k^{-1} - (\ln 1000 + \gamma_E)$는 $0$보다 크고 $\tfrac{1}{1000}$보다 작습니다.
:::
