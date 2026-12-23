---
title: 램지 수의 하한 (에르되시)
title_en: The Erdős Lower Bound for Ramsey Numbers
aliases: [에르되시의 램지 하한, 대각 램지 수의 하한, 확률로 얻는 램지 하한, Erdős lower bound, probabilistic lower bound for Ramsey numbers]
kind: theorem
field: combinatorics
msc: ["05D10", "05D40", "05C55"]
level: undergrad
summary: "무작위 그래프에서 서로 인접한 꼭짓점 s개의 집합과 안정집합 t개의 집합의 개수의 기댓값을 구해, C(n, s) p^C(s, 2) + C(n, t) (1 − p)^C(t, 2) < 1 이면 R(s, t) > n 임을 보인다. p = 1/2 로 두어 s 가 3 이상이면 R(s, s) > (√2)^s 임을 정수의 계산만으로 증명한다."
requires: [set, subset, number-of-elements-is-unique, well-ordering-principle, mathematical-induction, prime-power-divisors, factorial, binomial-coefficient, number-of-injections, combinations-and-permutations, number-of-subsets-of-given-size, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, disjoint-union-count, graph, graph-homogeneous-set, ramsey-number, ramsey-binomial-upper-bound, small-ramsey-numbers, number-of-functions, sum-over-a-finite-set, random-graph, first-moment-principle]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Applying Probability to Ramsey Theory, source/s_ramsey_probability.ptx:4–51; Exercises, source/s_ramsey_exercises.ptx:2–12"
    checked: original
    note: "4 는 이 정리를 에르되시가 처음 발표한 방식에 충실하게 싣는다고 적는다. 7–36 은 그 증명으로 그래프의 개수를 세고, 37–48 은 같은 것을 확률 1/2 인 무작위 그래프와 기댓값으로 다시 적는다. (1)과 (2)의 증명이 뒤의 길이다. 출처의 정리는 R(n, n) 이 (n/(e√2))·2^{n/2} 이상이라는 것이고, 증명은 스털링 어림과 계산을 생략하고 끝낸다(증명 마지막 줄의 식은 분모가 e√n 으로 되어 있어 정리의 식과 다르다). 이 항목의 (3)은 인수 n/(e√2) 가 없는 어림이고 계산을 모두 적는다. 50 은 이 하한과 이항계수 상한 사이의 간격이 크게 줄지 않았다고 적는다. 연습문제 s_ramsey_exercises.ptx:4–8 은 크기 2 log n 의 두 종류의 집합의 개수의 기댓값이 1 보다 작다는 것을 묻는다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Ramsey_Bounds/Ramsey_Bounds.thy:566–575 (Ramsey_number_lower_gen), 801–831 (Ramsey_number_lower_off_diag, RN_lower_off_diag), 833–900 (Ramsey_number_lower, RN_lower)"
    checked: original
    note: "570 의 Ramsey_number_lower_gen 이 (1)의 가정과 결론이고(출처는 0 < p < 1 로 둔다), 897 의 RN_lower 가 (3)이다. (3)의 증명의 길, 곧 C(n, s) 를 n^s/s! 로 누르고 2^{1+s/2} < s! 을 s = 3 부터 귀납으로 보이는 것은 834–895행의 것이다. 이 항목은 양변을 제곱해 2^{s+2} < (s!)² 으로 적어 실수 지수를 쓰지 않는다. p = 0 과 p = 1 도 허락한다. 801–831행은 두 수가 k, l 일 때 p = k/(k + l) 로 두어 하한을 얻는다. 예시 '두 수가 다를 때의 확률 고르기'가 같은 발상으로, 1/2 이 아닌 p 를 쓴다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "2.1 Complete graphs, pp. 4–5"
    checked: original
    note: "완전그래프의 변을 확률 1/2 로 두 색으로 칠하고 한 색인 부분의 개수의 기댓값이 1 보다 작음을 보이는 같은 논법을 적는다. 에르되시가 1947년에 얻은 하한이라고 말하고, 그 뒤로 눈에 띄는 개선은 스펜서가 국소 보조정리로 상수 인수 2 를 얻은 것 하나였다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, $0$ 이상인 정수를 지수로 하는 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이다($0^0 = 1$). $\sqrt{2}$는 [[square-root-exists|제곱근]]의 것이다. 다음이 성립한다. $n$, $s$, $t$는 자연수이다.

1. (일반형) $p$가 $0 \le p \le 1$인 실수이고
   $$
   \begin{aligned}
   &C(n, s)\,p^{C(s, 2)} \\
   &\quad + C(n, t)\,(1 - p)^{C(t, 2)} < 1
   \end{aligned}
   $$
   이면 $\operatorname{R}(s, t) > n$이다.
2. (대각의 경우) $2 \cdot C(n, s) < 2^{C(s, 2)}$이면 $\operatorname{R}(s, s) > n$이다.
3. (지수로 자라는 하한) $s \ge 3$이면 $\operatorname{R}(s, s)^2 > 2^s$, 곧 $\operatorname{R}(s, s) > (\sqrt{2})^s$이다. $s = 2$이면 $\operatorname{R}(2, 2) = 2 = (\sqrt{2})^2$으로 등호이다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on two-color Ramsey numbers, the binomial coefficient $C(n, k)$ as in its entry, and powers of real numbers with nonnegative integer exponents as in their entry ($0^0 = 1$). The number $\sqrt{2}$ is as in the entry on square roots. The following hold. Here $n$, $s$, $t$ are natural numbers.

1. (General form) If $p$ is a real number with $0 \le p \le 1$ and
   $$
   \begin{aligned}
   &C(n, s)\,p^{C(s, 2)} \\
   &\quad + C(n, t)\,(1 - p)^{C(t, 2)} < 1,
   \end{aligned}
   $$
   then $\operatorname{R}(s, t) > n$.
2. (The diagonal case) If $2 \cdot C(n, s) < 2^{C(s, 2)}$, then $\operatorname{R}(s, s) > n$.
3. (An exponentially growing lower bound) If $s \ge 3$, then $\operatorname{R}(s, s)^2 > 2^s$, that is, $\operatorname{R}(s, s) > (\sqrt{2})^s$. If $s = 2$, then equality $\operatorname{R}(2, 2) = 2 = (\sqrt{2})^2$ holds.
:::

## 직관

$\operatorname{R}(s, s) > n$이라는 것은 서로 인접한 꼭짓점 $s$개도, 서로 인접하지 않은 꼭짓점 $s$개도 없는 꼭짓점 $n$개짜리 그래프가 있다는 말입니다. 그런 그래프를 직접 만들려면 규칙이 필요한데, 규칙이 있는 그래프에는 한쪽 무늬가 생기기 쉽습니다. 이 정리의 증명은 그래프를 만들지 않습니다. 쌍마다 공정한 동전을 던져 변을 정하고, 피하고 싶은 집합이 평균 몇 개 나오는지만 셉니다.

꼭짓점 $s$개의 집합 하나가 서로 인접하려면 동전 $C(s, 2)$개가 모두 앞면이어야 하므로 확률은 $1/2^{C(s, 2)}$입니다. 모두 뒷면일 확률도 같습니다. 그런 집합이 $C(n, s)$개 있으니 평균 개수는 $2C(n, s)/2^{C(s, 2)}$입니다. 이 값이 $1$보다 작으면 하나도 나오지 않는 경우가 있습니다.

$C(s, 2)$는 $s^2/2$ 정도로 커지고 $C(n, s)$는 많아야 $n^s$이므로, 평균이 $1$보다 작다는 조건은 어림잡아 $n$이 $2^{s/2}$보다 작다는 것입니다. (3)은 이것을 정확한 부등식으로 바꾼 것입니다. 한편 [[ramsey-binomial-upper-bound|램지 수의 이항계수 상한]]의 (2)는 $\operatorname{R}(s, s) \le 4^{s-1}$이라고 말합니다. 두 정리를 합하면 $s \ge 3$에서 $\operatorname{R}(s, s)$는 $(\sqrt{2})^s$과 $4^{s-1}$ 사이에 있습니다.

## 증명

:::idea
변의 확률이 $p$인 무작위 그래프에서 "원소가 $s$개인 집합 $S$가 서로 인접하다"와 "원소가 $t$개인 집합 $S$가 안정하다"는 유한 개의 사건을 모두 피하는 그래프를 찾는다. 확률의 합이 가정의 왼쪽이다. (3)은 $n^2 \le 2^s$인 가장 큰 정수 $n$에 (2)를 쓴다.
:::

:::hint
$C(n, s)$에 $s!$을 곱하면 순열의 수가 되고, 그것은 $n^s$ 이하입니다.
:::

:::hint
(3)에서 (2)의 가정을 제곱해 보세요. $2C(s, 2) = s^2 - s$이므로, $n^2 \le 2^s$이면 $2^{s + 2} < (s!)^2$이라는 부등식만 남습니다.
:::

:::proof
**(1)의 증명.** 꼭짓점이 $n$개이고 변의 확률이 $p$인 [[random-graph|무작위 그래프]]의 기호를 쓰고 $V = \{1, \dots, n\}$이라 하자. $S \in \mathscr{P}_s(V)$마다 $A_S$를 $S$가 $G_E$의 서로 인접한 꼭짓점의 집합이라는 사건, $T \in \mathscr{P}_t(V)$마다 $A'_T$를 $T$가 $G_E$의 안정집합이라는 사건이라 하자. 무작위 그래프의 (3)에 의해 $P(A_S) = p^{C(s, 2)}$이고 $P(A'_T) = (1 - p)^{C(t, 2)}$이다. [[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)에 의해 $S$는 $C(n, s)$개, $T$는 $C(n, t)$개이므로(어느 쪽이든 $0$개일 수 있다) 이 사건들의 확률의 합은 가정의 왼쪽이고 $1$보다 작다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (3)에 의해 이 사건들에 모두 들지 않는 $E$가 있다. $G_E$에는 서로 인접한 꼭짓점 $s$개의 집합도, 원소가 $t$개인 안정집합도 없으므로 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)에 의해 $\omega(G_E) < s$이고 $\alpha(G_E) < t$이다. [[ramsey-number|두 색의 램지 수]]의 (2)의 (ii)에 의해 $n < \operatorname{R}(s, t)$이다.

**(2)의 증명.** (1)에 $t = s$, $p = 1/2$을 넣으면 왼쪽은 $2 \cdot C(n, s)/2^{C(s, 2)}$이고 가정에 의해 $1$보다 작다.

**(3)의 증명.** 먼저 $s \ge 3$이면

**(가)** $2^{s + 2} < (s!)^2$

임을 $s$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $s = 3$이면 $2^5 = 32 < 36 = (3!)^2$이다. $s$에서 성립하면 $(s + 1)! = s! \cdot (s + 1)$이고 $2 < (s + 1)^2$이므로
$$
\begin{aligned}
2^{s + 3} &= 2 \cdot 2^{s + 2} < 2\,(s!)^2 \\
&< (s + 1)^2 (s!)^2 = \bigl((s + 1)!\bigr)^2
\end{aligned}
$$
이다.

$s \ge 3$이라 하자. $n^2 \le 2^s$인 자연수 $n$ 전체의 집합은 $1$을 원소로 갖고 위로 유계이므로($n \le n^2 \le 2^s$) [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소가 있다. 그것을 $n$이라 하자. 그러면 $2^s < (n + 1)^2$이다.

**(나)** $C(n, s) \cdot s! \le n^s$이다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)에 의해 왼쪽은 $P(n, s)$이고, 이것은 원소가 $n$개인 집합의 길이 $s$인 열 가운데 단사인 것의 개수이다([[number-of-injections|단사의 개수]]의 (7)). 길이 $s$인 열은 모두 $n^s$개이므로([[number-of-functions|함수의 개수]]의 (3)) 부등식이 따른다.

(나)를 제곱하고 $n^2 \le 2^s$을 쓰면
$$
\bigl(C(n, s) \cdot s!\bigr)^2 \le (n^2)^s \le 2^{s^2}
$$
이다. 양변에 $4$를 곱하고 (가)를 쓰면
$$
\begin{aligned}
\bigl(2\,C(n, s)\bigr)^2 (s!)^2 &\le 2^{s^2 + 2} \\
&= 2^{s + 2} \cdot 2^{s^2 - s} \\
&< (s!)^2 \cdot 2^{s^2 - s}
\end{aligned}
$$
이다. $(s!)^2 > 0$이므로 $(2\,C(n, s))^2 < 2^{s^2 - s}$이다. 이항계수의 (4)와 (2)에 의해 $2\,C(s, 2) = s \cdot C(s - 1, 1) = s(s - 1)$이므로 오른쪽은 $(2^{C(s, 2)})^2$이고, $2\,C(n, s) < 2^{C(s, 2)}$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)). (2)에 의해 $\operatorname{R}(s, s) > n$, 곧 $\operatorname{R}(s, s) \ge n + 1$이고
$$
\operatorname{R}(s, s)^2 \ge (n + 1)^2 > 2^s
$$
이다. $\bigl((\sqrt{2})^s\bigr)^2 = \bigl((\sqrt{2})^2\bigr)^s = 2^s$이고 $\operatorname{R}(s, s) > 0$, $(\sqrt{2})^s > 0$이므로 $\operatorname{R}(s, s) > (\sqrt{2})^s$이다.

$s = 2$이면 두 색의 램지 수의 (3)의 (ii)에 의해 $\operatorname{R}(2, 2) = 2$이고 $(\sqrt{2})^2 = 2$이다.
:::

## 예시와 반례

:::example[작은 s 에서 (2)가 주는 하한]
$s = 4$이면 $2^{C(4, 2)} = 2^6 = 64$입니다. $C(6, 4) = 15$이므로 $2 \cdot 15 = 30 < 64$이고, $C(7, 4) = 35$이므로 $2 \cdot 35 = 70 > 64$입니다. 그래서 (2)로 얻는 가장 좋은 결과는 $\operatorname{R}(4, 4) > 6$입니다. [[small-ramsey-numbers|작은 램지 수]]에서 구한 참값은 $\operatorname{R}(4, 4) = 18$이므로 이 하한은 참값에 견주어 작습니다. $s$를 바꾸며 (2)의 가정이 성립하는 가장 큰 $n$을 계산하면 $s = 3, 4, 5, 6, 10$에서 차례로 $3, 6, 11, 17, 100$입니다. (3)의 $(\sqrt{2})^s$은 $s = 10$에서 $32$이므로, (3)은 (2)보다 약하지만 모든 $s$에서 한 식으로 쓸 수 있는 꼴입니다.
:::

:::example[두 수가 다를 때의 확률 고르기]
$s = 3$, $t = 10$에서 $p = 1/10$, $n = 12$로 두면 $C(12, 3) \cdot (1/10)^3 = 0.22$이고 $C(12, 10) \cdot (9/10)^{45} = 66 \cdot (9/10)^{45} < 0.58$이므로 합은 $1$보다 작습니다. 따라서 (1)에 의해 $\operatorname{R}(3, 10) > 12$입니다. $p = 1/2$로 두면 $n = 12$에서 첫 항이 $220/8$로 $1$보다 훨씬 커서 아무것도 얻지 못합니다. 서로 인접한 세 꼭짓점을 피하는 쪽이 더 어려우므로 변의 확률을 낮추는 것입니다.
:::

:::counterexample[가정이 성립하지 않는 n]
(2)의 가정은 충분조건일 뿐입니다. $s = 3$, $n = 4$이면 $2 \cdot C(4, 3) = 8 = 2^{C(3, 2)}$이라 가정이 성립하지 않습니다. 그러나 [[small-ramsey-numbers|작은 램지 수]]에 의해 $\operatorname{R}(3, 3) = 6 > 4$입니다. 평균 개수가 $1$ 이상이어도 하나도 없는 그래프가 있을 수 있습니다.
:::

## 확인 질문

:::check[(3)에서 s 가 3 이상이라는 가정]
(3)의 진짜 부등식은 $s = 1$에서 성립하나요?

---

성립하지 않습니다. $\operatorname{R}(1, 1) = 1$이고 $1^2 = 1 < 2 = 2^1$입니다. $s = 2$에서는 $\operatorname{R}(2, 2)^2 = 4 = 2^2$으로 등호입니다. 증명에서 이 가정은 $2^{s+2} < (s!)^2$에 쓰였는데, $s = 2$이면 $16 < 4$가 되어 거짓입니다.
:::

:::check[p 가 0 일 때의 (1)]
$p = 0$이고 $s \ge 2$일 때 (1)은 무엇을 말하나요?

---

$C(s, 2) \ge 1$이므로 $p^{C(s, 2)} = 0$이고 가정은 $C(n, t) < 1$, 곧 $n < t$입니다. 그러면 결론은 $\operatorname{R}(s, t) > n$이고, 이런 $n$ 가운데 가장 큰 것으로 $\operatorname{R}(s, t) \ge t$를 얻습니다($t = 1$이면 이런 자연수 $n$이 없지만 $\operatorname{R}(s, 1) \ge 1$은 분명합니다). 변이 하나도 없는 그래프를 쓴 것과 같습니다.
:::
