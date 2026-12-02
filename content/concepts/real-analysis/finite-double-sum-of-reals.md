---
title: 실수의 이중 합
title_en: Finite Double Sums of Real Numbers
aliases: [유한 이중 합, 합의 곱의 펼침, finite double sum, iterated finite sum, product of two finite sums]
kind: lemma
field: real-analysis
msc: ["26"]
level: undergrad
summary: 1 ≤ i ≤ n, 1 ≤ j ≤ m 인 쌍마다 정해진 실수의 이중 합에서 두 합의 순서를 바꾸어도 값이 같다는 것을, 실수의 유한 합의 끝항 떼기와 선형성만으로 증명한다. 이중 합의 선형성과 항별 비교, 두 합의 곱의 펼침, 바깥 첨자만의 수를 곱하는 규칙, 상수와 부호를 함께 진술한다.
requires: [double-sum-interchange, prime-number, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 뒤의 문단 (p.92); 10.1.2 소절, Proposition 10.1.5 의 증명 (p.93–94); 10.2절, Theorem 10.2.2 의 증명 (p.105); 11.3.4 소절, Theorem 11.3.5 와 그 앞 문단 (p.157)"
    checked: original
    note: "출처는 다음 세 곳에서 두 첨자에 걸친 유한 합을 다시 묶거나 순서를 바꾸어 쓴다. 10.1.1 소절의 Definition 10.1.1 뒤 문단(p.92)은 분할의 작은 직사각형이 원래 직사각형을 덮고 그 부피의 합이 원래 직사각형의 부피라는 것을 'left to reader' 로 두고, Proposition 10.1.5 의 증명(p.93–94)은 Σ_{k=1}^N Σ_{j∈I_k} 를 Σ_{j=1}^{Ñ} 로 바꿔 쓴다. Theorem 10.2.2 의 증명(p.105)은 L((P, P′), f) = Σ_{i=1}^N Σ_{j=1}^K m_{i,j}V(R_i × R′_j) 를 Σ_{i=1}^N (Σ_{j=1}^K m_{i,j}V(R′_j)) V(R_i) 로 고쳐 쓰는데, 이것은 이 항목의 (4)의 꼴이다. 11.3.4 소절의 Theorem 11.3.5(Fubini for sums, p.157)는 복소수의 이중수열에서 각 k 의 Σ_m |a_{k,m}| 과 그 합 Σ_k (Σ_m |a_{k,m}|) 가 수렴하면 두 순서의 이중급수가 같다는 정리이고, 그 앞 문단은 실수 급수의 경우가 1권 Exercise 2.6.15 였다고 적는다. 이 항목의 (1)은 두 첨자의 범위가 유한한 경우이다. 이 항목의 진술과 증명은 이 사이트가 썼고, 합은 리만 적분 강의의 실수의 유한 합(finite-sum-of-reals)이다."
  - ref: lebl-basic-analysis
    loc: 2.6절, Exercise 2.6.15 (p.112)
    checked: original
    note: "Exercise 2.6.15(p.112, 'Tonelli/Fubini for sums')는 두 첨자가 모두 끝없이 이어지는 이중급수에서 순서를 바꾸는 문제이다. 이 항목의 (1)은 두 첨자의 범위가 유한한 경우이다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Example 7.1.1, trench_real_analysis.tex:31414–31526; Example 7.1.2, trench_real_analysis.tex:31692–31745; 연습문제 7.1.3, trench_real_analysis.tex:32767–32808"
    checked: original
    note: "Example 7.1.1 의 풀이(줄 31480–31509)는 Σ_{i=1}^r Σ_{j=1}^s x̄_i(x_i − x_{i−1})(y_j − y_{j−1}) 같은 이중 합을 두 유한 합의 곱 [Σ_{i=1}^r x̄_i(x_i − x_{i−1})][Σ_{j=1}^s (y_j − y_{j−1})] 으로 적고, Example 7.1.2 의 풀이도 상합의 이중 합을 Σ_{i=1}^r (x_i² − x_{i−1}²) Σ_{j=1}^s (y_j − y_{j−1}) 같은 두 유한 합의 곱으로 나눠 적는다. 이것은 이 항목의 (3)의 꼴이다. 연습문제 7.1.3(줄 32767–32808)의 '증명'도 리만 합 Σ_{i=1}^r Σ_{j=1}^s f(ξ_i)g(η_j)(x_i − x_{i−1})(y_j − y_{j−1}) 를 두 리만 합의 곱 σ_1σ_2 로 적는데, 이것도 (3)의 꼴이다. 확인 질문 '$\\sum_{i=1}^{3} \\sum_{j=1}^{2} ij$의 값은?'은 (3)으로 이중 합을 두 합의 곱으로 바꾸는 계산이라 같은 꼴을 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반복 하한 등식, 퇴화 경우 배제 a < b·c < d). 독립 검토 없음"
added: 2026-12-01
---

:::statement
유한 합 $\sum_{i=m}^{n}$, 빈 합, 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이고, 유한 합의 선형성과 부등식은 [[linearity-and-order-of-finite-sums]]의 것이다(그 (8)에 의해 범위에서만 정해진 항에도 쓴다). 덧셈, 곱셈과 (K…)는 [[real-number-arithmetic]]의 것이다.

**이중 합.** $n$, $m$을 $0$ 이상인 정수라 하고, $1 \le i \le n$, $1 \le j \le m$인 정수의 쌍 $(i, j)$마다 실수 $t_{i,j}$가 $i$, $j$에 대한 식이나 이미 정해진 대상으로 하나씩 정해져 있다고 하자($n = 0$이거나 $m = 0$이면 그런 쌍이 없다). $1 \le i \le n$인 정수 $i$마다 $1 \le j \le m$에서 정해진 항 $t_{i,j}$의 합 $\sum_{j=1}^{m} t_{i,j}$는 실수 하나로 정해지므로, 이것을 $i$번째 항으로 하는 합
$$
\sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} t_{i,j} \Bigr)
$$
이 정해진다. 같은 방식으로 $\sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j} = \sum_{j=1}^{m} \bigl( \sum_{i=1}^{n} t_{i,j} \bigr)$이 정해진다. 이 두 수를 **이중 합**(double sum)이라 하고, 앞의 것을 "$i$가 바깥인 이중 합", 뒤의 것을 "$j$가 바깥인 이중 합"이라 부른다. 두 첨자 $i$, $j$는 기호 안에서만 쓰는 이름이다.

다음이 성립한다. 아래에서 $n$, $m$은 $0$ 이상인 정수이고, $t_{i,j}$, $s_{i,j}$는 위와 같이 $1 \le i \le n$, $1 \le j \le m$인 쌍마다 정해진 실수이며, $c$는 실수이다.

1. (순서 바꾸기)
   $$
   \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = \sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j}
   $$
   이다.
2. (선형성과 항별 비교)
   $$
   \begin{aligned}
   &\sum_{i=1}^{n} \sum_{j=1}^{m} (c\,s_{i,j} + t_{i,j}) \\
   &\quad = c \sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} + \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}
   \end{aligned}
   $$
   이고, $\sum_{i=1}^{n} \sum_{j=1}^{m} (s_{i,j} - t_{i,j}) = \sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} - \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$이다. 또 모든 쌍 $(i, j)$에서 $s_{i,j} \le t_{i,j}$이면 $\sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} \le \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$이다.
3. (두 합의 곱의 펼침) $1 \le i \le n$에서 정해진 실수 $a_i$와 $1 \le j \le m$에서 정해진 실수 $b_j$에 대하여
   $$
   \Bigl( \sum_{i=1}^{n} a_i \Bigr) \Bigl( \sum_{j=1}^{m} b_j \Bigr) = \sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j
   $$
   이다.
4. (바깥 첨자만의 수를 곱하기) $1 \le i \le n$에서 정해진 실수 $u_i$와 $1 \le j \le m$에서 정해진 실수 $v_j$에 대하여
   $$
   \begin{aligned}
   \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} t_{i,j} \Bigr) u_i &= \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} u_i, \\
   \sum_{j=1}^{m} \Bigl( \sum_{i=1}^{n} t_{i,j} \Bigr) v_j &= \sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j} v_j
   \end{aligned}
   $$
   이다.
5. (상수와 부호) 모든 쌍에서 $t_{i,j} = c$이면 $\sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = (nm)\,c$이다. 모든 쌍에서 $0 \le t_{i,j}$이면 $0 \le \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$이다.

(2)–(5)는 $j$가 바깥인 이중 합에 대해서도 $i$와 $j$, $n$과 $m$의 자리를 바꾸어 그대로 성립한다.
:::

:::english
Finite sums $\sum_{i=m}^{n}$, the empty sum and sums of terms given only on a range are those of the entry on finite sums of real numbers, and the linearity and order properties of finite sums are those of the entry on them (by its item (8) they are also used for terms given only on a range). Addition, multiplication and (K…) are those of the entry on real number arithmetic.

**Double sums.** Let $n$, $m$ be integers with $n \ge 0$, $m \ge 0$, and suppose that for each pair $(i, j)$ of integers with $1 \le i \le n$, $1 \le j \le m$ a real number $t_{i,j}$ is given by an expression in $i$, $j$ or by an already determined object (if $n = 0$ or $m = 0$ there is no such pair). For each integer $i$ with $1 \le i \le n$, the sum $\sum_{j=1}^{m} t_{i,j}$ of the terms $t_{i,j}$ given for $1 \le j \le m$ is a single real number, so the sum
$$
\sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} t_{i,j} \Bigr)
$$
with this number as its $i$th term is determined. In the same way $\sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j} = \sum_{j=1}^{m} \bigl( \sum_{i=1}^{n} t_{i,j} \bigr)$ is determined. These two numbers are called **double sums**; the first is called the double sum with $i$ outside, the second the double sum with $j$ outside. The two indices $i$, $j$ are names used only inside the symbol.

The following hold. Below, $n$, $m$ are integers with $n \ge 0$, $m \ge 0$, the numbers $t_{i,j}$, $s_{i,j}$ are real numbers given as above for each pair with $1 \le i \le n$, $1 \le j \le m$, and $c$ is a real number.

1. (Interchanging the order)
   $$
   \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = \sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j} .
   $$
2. (Linearity and termwise comparison)
   $$
   \begin{aligned}
   &\sum_{i=1}^{n} \sum_{j=1}^{m} (c\,s_{i,j} + t_{i,j}) \\
   &\quad = c \sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} + \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j},
   \end{aligned}
   $$
   and $\sum_{i=1}^{n} \sum_{j=1}^{m} (s_{i,j} - t_{i,j}) = \sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} - \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$. Moreover, if $s_{i,j} \le t_{i,j}$ for every pair $(i, j)$, then $\sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} \le \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$.
3. (Expanding a product of two sums) For real numbers $a_i$ given for $1 \le i \le n$ and $b_j$ given for $1 \le j \le m$,
   $$
   \Bigl( \sum_{i=1}^{n} a_i \Bigr) \Bigl( \sum_{j=1}^{m} b_j \Bigr) = \sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j .
   $$
4. (Multiplying by numbers depending only on the outer index) For real numbers $u_i$ given for $1 \le i \le n$ and $v_j$ given for $1 \le j \le m$,
   $$
   \begin{aligned}
   \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} t_{i,j} \Bigr) u_i &= \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} u_i, \\
   \sum_{j=1}^{m} \Bigl( \sum_{i=1}^{n} t_{i,j} \Bigr) v_j &= \sum_{j=1}^{m} \sum_{i=1}^{n} t_{i,j} v_j .
   \end{aligned}
   $$
5. (Constants and signs) If $t_{i,j} = c$ for every pair, then $\sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j} = (nm)\,c$. If $0 \le t_{i,j}$ for every pair, then $0 \le \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$.

Items (2)–(5) also hold for the double sum with $j$ outside, with the roles of $i$ and $j$, and of $n$ and $m$, exchanged.
:::

## 직관

$t_{i,j}$를 $n$개의 행과 $m$개의 열로 이루어진 표의 $i$번째 행, $j$번째 열 칸에 적은 수라고 생각해 봅시다. $i$가 바깥인 이중 합은 행마다 칸의 수를 더한 다음 그 행의 합들을 더한 것이고, $j$가 바깥인 이중 합은 열마다 더한 다음 열의 합들을 더한 것입니다. (1)은 어느 쪽으로 더해도 표 전체의 합이 같다는 말입니다. 가게의 장부에서 날마다의 매출을 더하든 품목마다의 매출을 더하든 한 달 매출은 같은 것과 같습니다. 비유가 정의와 맞는 곳은 "칸마다 수가 정확히 하나 적혀 있다"는 것이 "쌍 $(i, j)$마다 $t_{i,j}$가 하나씩 정해져 있다"에 해당한다는 점입니다.

줄임표로 쓰면 당연해 보이지만, 이 사이트의 실수의 유한 합은 부분합의 차로 정의되어 있어서 이 사실도 증명해야 합니다. 증명은 열을 하나씩 늘려 가는 귀납법입니다. 열이 하나 늘면 각 행의 합에 그 열의 칸이 하나씩 더해지고, 그 더해진 칸들을 모으면 새 열의 합이 됩니다.

(3)과 (4)는 다르부 합처럼 칸의 수가 "행에만 걸린 수"와 "열에만 걸린 수"의 곱으로 되어 있을 때 쓰는 규칙입니다. (3)은 $(a_1 + a_2)(b_1 + b_2 + b_3)$를 펼치면 $a_i b_j$ 여섯 개를 모두 더한 것이 된다는 것의 일반형입니다.

## 증명

:::idea
$n$과 표를 고정하고, 열의 수 $k$를 $0$부터 $m$까지 늘리는 귀납법으로 (1)을 보인다. 한 단계에서 쓰는 것은 유한 합의 끝항 떼기, 두 합의 합의 규칙, 항이 같으면 합도 같다는 것이다. (2)–(5)는 유한 합의 성질을 안쪽 합과 바깥 합에 한 번씩 쓴 것이다.
:::

:::hint
$0 \le k \le m$인 정수 $k$에 대하여 $\sum_{i=1}^{n} \sum_{j=1}^{k} t_{i,j} = \sum_{j=1}^{k} \sum_{i=1}^{n} t_{i,j}$를 보이면 된다. $k = 0$이면 안쪽 합이 모두 빈 합이다.
:::

:::hint
$k$에서 $k + 1$로 갈 때 $i$마다 $\sum_{j=1}^{k+1} t_{i,j} = \sum_{j=1}^{k} t_{i,j} + t_{i,k+1}$이다. 이 $n$개의 식을 $i$에 대해 더하면 오른쪽은 두 합의 합이다.
:::

:::proof
"합 ($n$)"은 [[finite-sum-of-reals]]의 번호이고, "선형 ($n$)"은 [[linearity-and-order-of-finite-sums]]의 번호이다. 선형 (8)에 의해 합 (2)–(4)와 선형 (1)–(7)을 범위에서만 정해진 항에 그대로 쓴다. 이 증명에 나오는 합은 모두 시작 번호가 $1$이고 끝 번호가 $0$ 이상인 정수이므로 정의되어 있다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L3)으로 다룬다. 귀납법은 [[mathematical-induction]]의 시작점이 $0$인 꼴이다.

**안쪽 합이 같으면 바깥 합도 같다는 것.** 아래에서 자주 쓰는 다음 사실을 먼저 적는다. $1 \le i \le n$인 모든 정수 $i$에서 두 실수 $A_i$, $B_i$가 정해져 있고 $A_i = B_i$이면 합 (4)에 의해 $\sum_{i=1}^{n} A_i = \sum_{i=1}^{n} B_i$이다. 그래서 안쪽 합을 $i$마다 같은 수로 고쳐 쓴 식은 바깥 합에서도 같은 수이다.

**1의 증명.** $n$과 $t_{i,j}$를 고정한다. $0$ 이상인 정수 $k$에 대한 명제 $S_k$를 "$k \le m$이면 $\sum_{i=1}^{n} \sum_{j=1}^{k} t_{i,j} = \sum_{j=1}^{k} \sum_{i=1}^{n} t_{i,j}$이다"로 둔다. $k \le m$이면 $1 \le j \le k$인 $j$는 $j \le m$이므로((Z6)) 안쪽의 항 $t_{i,j}$가 정해져 있고, 두 이중 합이 정해진다.

기초 단계: $k = 0$이면 합 (2)에 의해 $1 \le i \le n$인 모든 $i$에서 $\sum_{j=1}^{0} t_{i,j} = 0$이다. 그래서 왼쪽은 모든 항이 $0$인 합이고, 선형 (2)와 (K9)에 의해 $\sum_{i=1}^{n} 0 = n \cdot 0 = 0$이다. 오른쪽은 끝 번호가 $0$인 빈 합이므로 합 (2)에 의해 $0$이다. 따라서 $S_0$이 참이다.

귀납 단계: $k \ge 0$인 정수 $k$에서 $S_k$가 참이라 하고 $k + 1 \le m$이라 하자. (L3)과 (Z6)에 의해 $k \le m$이므로 $S_k$의 등식이 성립한다. $1 \le i \le n$인 $i$마다, 항 $t_{i,j}$는 $1 \le j \le m$에서 정해져 있고 $k + 1 \le m$이므로 합 (3)에 의해
$$
\sum_{j=1}^{k+1} t_{i,j} = \sum_{j=1}^{k} t_{i,j} + t_{i,k+1}
$$
이다. 안쪽 합이 같으면 바깥 합도 같으므로, 선형 (1)의 "특히"의 둘째 식과 $S_k$에 의해
$$
\begin{aligned}
\sum_{i=1}^{n} \sum_{j=1}^{k+1} t_{i,j} &= \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{k} t_{i,j} + t_{i,k+1} \Bigr) \\
&= \sum_{i=1}^{n} \sum_{j=1}^{k} t_{i,j} + \sum_{i=1}^{n} t_{i,k+1} \\
&= \sum_{j=1}^{k} \sum_{i=1}^{n} t_{i,j} + \sum_{i=1}^{n} t_{i,k+1}
\end{aligned}
$$
이다. 마지막 식은 $1 \le j \le m$에서 정해진 항 $\sum_{i=1}^{n} t_{i,j}$의 끝 번호 $k$까지의 합에 $(k + 1)$번째 항을 더한 것이므로, 합 (3)에 의해 $\sum_{j=1}^{k+1} \sum_{i=1}^{n} t_{i,j}$와 같다. 따라서 $S_{k+1}$이 참이다. 귀납법에 의해 $0$ 이상인 모든 정수 $k$에서 $S_k$가 참이고, $k = m$으로 두면 (1)이다.

**2의 증명.** $1 \le i \le n$인 $i$마다 선형 (1)에 의해 $\sum_{j=1}^{m} (c\,s_{i,j} + t_{i,j}) = c \sum_{j=1}^{m} s_{i,j} + \sum_{j=1}^{m} t_{i,j}$이다. 안쪽 합이 같으면 바깥 합도 같으므로, 이 식의 오른쪽을 $i$번째 항으로 하는 합에 선형 (1)을 다시 쓰면
$$
\begin{aligned}
&\sum_{i=1}^{n} \Bigl( c \sum_{j=1}^{m} s_{i,j} + \sum_{j=1}^{m} t_{i,j} \Bigr) \\
&\quad = c \sum_{i=1}^{n} \sum_{j=1}^{m} s_{i,j} + \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}
\end{aligned}
$$
이다. 차의 식은 같은 논법을 선형 (1)의 둘째 식에 쓴 것이다. 모든 쌍에서 $s_{i,j} \le t_{i,j}$이면, $i$마다 선형 (3)에 의해 $\sum_{j=1}^{m} s_{i,j} \le \sum_{j=1}^{m} t_{i,j}$이고, 이 두 수를 $i$번째 항으로 하는 두 합에 선형 (3)을 다시 쓰면 결론이 나온다.

**3의 증명.** $B = \sum_{j=1}^{m} b_j$로 두자. 선형 (1)의 "특히"의 첫 식과 (K1)에 의해 $\bigl( \sum_{i=1}^{n} a_i \bigr) B = B \sum_{i=1}^{n} a_i = \sum_{i=1}^{n} B\,a_i$이다. $1 \le i \le n$인 $i$마다 (K1)과 선형 (1)의 "특히"의 첫 식에 의해 $B\,a_i = a_i B = a_i \sum_{j=1}^{m} b_j = \sum_{j=1}^{m} a_i b_j$이다. 안쪽 합이 같으면 바깥 합도 같으므로 $\sum_{i=1}^{n} B\,a_i = \sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j$이다.

**4의 증명.** $1 \le i \le n$인 $i$마다 (K1)과 선형 (1)의 "특히"의 첫 식에 의해
$$
\begin{aligned}
\Bigl( \sum_{j=1}^{m} t_{i,j} \Bigr) u_i &= u_i \sum_{j=1}^{m} t_{i,j} \\
&= \sum_{j=1}^{m} u_i\,t_{i,j} = \sum_{j=1}^{m} t_{i,j} u_i
\end{aligned}
$$
이다(마지막 등식은 항마다 (K1)을 쓰고 합 (4)를 쓴 것이다). 안쪽 합이 같으면 바깥 합도 같으므로 첫 식이 나온다. 둘째 식은 같은 논법을 $j$가 바깥인 합에 쓴 것이다.

**5의 증명.** 모든 쌍에서 $t_{i,j} = c$이면, $i$마다 선형 (2)에 의해 $\sum_{j=1}^{m} t_{i,j} = (m - 1 + 1)c = mc$이고, 바깥 합에 선형 (2)를 다시 쓰면 $\sum_{i=1}^{n} mc = n(mc) = (nm)c$이다((K2)). 모든 쌍에서 $0 \le t_{i,j}$이면, (2)의 항별 비교를 모든 쌍에서 $s_{i,j} = 0$인 경우에 쓰고 방금 보인 것을 $c = 0$에 쓰면 $0 = (nm) \cdot 0 \le \sum_{i=1}^{n} \sum_{j=1}^{m} t_{i,j}$이다((K9)).

**$j$가 바깥인 이중 합.** 위의 (2)–(5)의 증명은 바깥 첨자와 안쪽 첨자의 이름과 범위만 쓰므로, $i$와 $j$, $n$과 $m$을 바꾸어 같은 증명을 쓰면 $j$가 바깥인 이중 합에 대한 같은 진술이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[두 행과 세 열로 늘어놓은 수]
$n = 2$, $m = 3$이고 $t_{i,j} = 2i - j$인 경우를 봅니다. 표로 쓰면 첫째 행은 $1, 0, -1$이고 둘째 행은 $3, 2, 1$입니다. 행마다 더하면 $\sum_{j=1}^{3} t_{1,j} = 0$, $\sum_{j=1}^{3} t_{2,j} = 6$이므로 $i$가 바깥인 이중 합은 $0 + 6 = 6$입니다. 열마다 더하면 $\sum_{i=1}^{2} t_{i,1} = 4$, $\sum_{i=1}^{2} t_{i,2} = 2$, $\sum_{i=1}^{2} t_{i,3} = 0$이므로 $j$가 바깥인 이중 합은 $4 + 2 + 0 = 6$이고, (1)대로 같습니다.

(2)로도 계산할 수 있습니다. $t_{i,j} = 2i + (-1)j$이므로 $2i$의 이중 합과 $j$의 이중 합으로 나눕니다. (3)을 $a_i = 2i$와 모든 항이 $1$인 $b_j$에 쓰면 $2i$의 이중 합은 $(2 + 4)(1 + 1 + 1) = 18$이고, 같은 방식으로 $j$의 이중 합은 $(1 + 1)(1 + 2 + 3) = 12$입니다. 따라서 이중 합은 $18 - 12 = 6$입니다.
:::

:::counterexample[끝 번호가 바깥 첨자에 걸린 합]
(1)은 안쪽 합의 끝 번호가 바깥 첨자에 따라 달라지지 않을 때의 진술입니다. 안쪽 합의 끝 번호가 바깥 첨자 자신인 합 $\sum_{i=1}^{2} \sum_{j=1}^{i} t_{i,j}$에서 두 기호의 자리만 맞바꾸면 다른 수가 나올 수 있습니다. $t_{i,j} = i$로 두면
$$
\begin{aligned}
\sum_{i=1}^{2} \sum_{j=1}^{i} i &= 1 + (2 + 2) = 5, \\
\sum_{j=1}^{2} \sum_{i=1}^{j} i &= 1 + (1 + 2) = 4
\end{aligned}
$$
입니다. 앞의 합이 더하는 쌍은 $(1, 1)$, $(2, 1)$, $(2, 2)$이고 뒤의 합이 더하는 쌍은 $(1, 1)$, $(1, 2)$, $(2, 2)$여서 더하는 칸부터 다릅니다. 이런 합은 이 항목의 이중 합이 아니고, (1)은 이 경우에 대해 아무것도 말하지 않습니다.
:::

:::remark[선형대수의 이중 합과의 관계]
선형대수 강의의 [[double-sum-interchange|이중 합의 순서 바꾸기]]는 같은 모양의 사실을 벡터의 유한 합으로 진술합니다. 실수의 유한 합과 벡터의 유한 합은 따로 정의되었으므로, 리만 적분의 유한 합으로 다르부 합을 다루는 이 강의에서는 이 항목을 씁니다.
:::

## 확인 질문

:::check[$\sum_{i=1}^{3} \sum_{j=1}^{2} ij$의 값은?]
$18$입니다. (3)을 $a_i = i$($1 \le i \le 3$)와 $b_j = j$($1 \le j \le 2$)에 쓰면 $(1 + 2 + 3)(1 + 2) = 6 \cdot 3 = 18$입니다. 행마다 더해도 $i = 1, 2, 3$에서 안쪽 합이 $3$, $6$, $9$이고 그 합이 $18$입니다.
:::

:::check[$n = 0$이고 $m = 4$일 때 $j$가 바깥인 이중 합의 값은?]
$0$입니다. $1 \le j \le 4$인 $j$마다 안쪽 합 $\sum_{i=1}^{0} t_{i,j}$는 빈 합이므로 $0$이고, 모든 항이 $0$인 합 $\sum_{j=1}^{4} 0$은 $4 \cdot 0 = 0$입니다. (1)대로 $i$가 바깥인 이중 합(끝 번호 $0$인 빈 합)과 같습니다. 이때 $t_{i,j}$는 하나도 정해지지 않지만 두 이중 합은 정해집니다.
:::
