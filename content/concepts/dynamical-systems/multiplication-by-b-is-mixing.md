---
title: b배 사상은 섞임
title_en: Multiplication by b Modulo One Is Mixing
aliases: [b배 사상의 섞임, b배 사상의 에르고딕성, 2배 사상의 섞임, times b map is mixing, doubling map is mixing, ergodicity of multiplication by b]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37E05", "11K16"]
level: undergrad
summary: "2 이상인 정수 b 를 곱해 소수 부분을 취하는 사상이 섞임임을 증명한다. 구간 조각이 r 개인 집합 A 와 구간 유한 개의 합집합 B 에서 k 걸음 뒤의 상관이 길이의 곱과 r/(4bᵏ) 이하로만 다르고, A 의 끝점이 b 진 눈금 위에 있으면 어느 걸음부터는 정확히 같다."
requires: [mixing-map, ergodic-map, ergodicity-of-circle-rotation, measure-preserving-map, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, set-algebra-probability, floor-function, power-of-a-real-number, bernoulli-inequality, archimedean-property, squeeze-lemma]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "8.1.2소절, Theorem 8.3 (pp.45–46), 8.1.3소절 Theorem 8.5 의 증명 (p.47)"
    checked: original
    note: "출처는 k ≥ 2 를 곱해 소수 부분을 취하는 사상이 르베그 측도에 대하여 에르고딕임을 르베그 밀도 정리로 증명한다. 길이가 1/kⁿ 인 눈금 구간에서 n 번 반복이 일차함수라는 것은 이 항목도 쓴다. 이 항목은 밀도 정리 대신 상관을 직접 셈해 섞임과 오차의 크기를 얻는다. Theorem 8.5 의 증명은 시프트의 두 기둥집합에서 n 이 충분히 크면 상관이 확률의 곱과 정확히 같다는 것을 쓴다. 겹치지 않는 자리의 숫자를 본다는 점에서 (1)과 같은 발상이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Proposition C.4 (p.227), Exercise C.10 (p.229), Proposition C.13 (p.230), 12절 식 (12.10)–(12.12) (p.115)"
    checked: original
    note: "원에서 z 를 zᵖ 으로 보내는 사상이 에르고딕인 것은 정확히 |p| ≥ 2 일 때라고 진술하고, 증명은 푸리에 급수로 하는 연습문제로 둔다. (3)에서 b ≥ 2 와 에르고딕이 같다는 것에 해당한다. 115쪽은 2배 사상이 이진 전개에서 시프트에 대응한다고 설명하고, Proposition C.13 은 독립인 글자의 시프트가 섞임이라는 것을 n 이 크면 상관이 확률의 곱과 같다는 것으로 증명한다. (1)과 같은 발상이다."
  - ref: mathlib4-ergodic-theory
    loc: "ergodic_nsmul (Dynamics/Ergodic/AddCircle.lean:158), ergodic_nsmul_add (:176)"
    checked: original
    note: "둘레가 T 인 원에서 n > 1 배 하는 사상과, n 배 한 뒤 정해진 점을 더하는 사상이 에르고딕이라는 정리이다. 확인 질문 '$b \\ge 2$이면 $b$배 한 뒤 $\\beta$만큼 돌리는 사상 $R_\\beta \\circ T_b$도 섞임인가?'가 다루는 사상이 둘째 정리의 것이고, 거기서는 에르고딕보다 강한 섞임을 보인다."
  - ref: shi-ergodic-theory-notes
    loc: "Example 2.4, Example 2.5 (p.5)"
    checked: original
    note: "Example 2.5 는 행렬식이 0 이 아닌 정수행렬이 토러스에 주는 사상이 에르고딕인 것은 정확히 1의 거듭제곱근이 고윳값이 아닐 때라는 것이고, 푸리에 급수로 증명한다. 1차원에서 b 를 곱하는 사상이면 (3)의 (a)와 (c)가 같다는 것이다. Example 2.4 는 알맞은 측도를 준 ℝ/ℤ 가 m 글자의 한쪽 시프트의 인자라서 에르고딕이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
구간 유한 개의 합집합 전체 $\mathcal{I}$와 길이 $\lambda$, 구간 조각은 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 것이고, $b$배 사상 $T_b$는 [[measure-preserving-map-examples|보측변환의 예]], $T_b^{-k}(B)$는 [[measure-preserving-map|보측변환]]의 것이다. 섞임은 [[mixing-map|섞임 보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]]의 것이고, 거듭제곱 $b^k$은 [[power-of-a-real-number]]의 것이다. $b$는 자연수이고 $k$, $m$은 $0$ 이상인 정수이다. $T_b$는 $([0, 1), \mathcal{I}, \lambda)$의 보측변환이다.

1. (눈금 구간에서는 정확히 같다) $A$가 구간 $\bigl[\tfrac{i}{b^m}, \tfrac{i+1}{b^m}\bigr)$($i$는 $0 \le i < b^m$인 정수) 몇 개의 합집합이고 $k \ge m$이면, 모든 $B \in \mathcal{I}$에서
   $$
   \lambda(A \cap T_b^{-k}(B)) = \lambda(A)\,\lambda(B)
   $$
   이다.
2. (오차) $A \in \mathcal{I}$의 구간 조각이 $r$개이면, 모든 $B \in \mathcal{I}$와 모든 $k$에서
   $$
   \begin{aligned}
   &|\lambda(A \cap T_b^{-k}(B)) - \lambda(A)\,\lambda(B)| \\
   &\qquad \le \frac{r}{4\,b^k}
   \end{aligned}
   $$
   이다. 오른쪽은 $B$에 기대지 않는다.
3. (섞임) 다음 셋은 서로 같은 말이다.
   - (a) $b \ge 2$이다.
   - (b) $T_b$는 섞임이다.
   - (c) $T_b$는 에르고딕이다.
:::

:::english
The family $\mathcal{I}$ of all unions of finitely many intervals in $[0, 1)$ with the length $\lambda$ and the interval pieces of its elements, the times $b$ map $T_b$, the iterated preimages $T_b^{-k}(B)$, mixing maps, ergodic maps, and powers $b^k$ are as defined earlier on this site. Here $b$ is a natural number and $k$, $m$ are nonnegative integers. The map $T_b$ is a measure-preserving map of $([0, 1), \mathcal{I}, \lambda)$.

1. (Exact equality on grid intervals) If $A$ is a union of some of the intervals $\bigl[\tfrac{i}{b^m}, \tfrac{i+1}{b^m}\bigr)$, where $i$ is an integer with $0 \le i < b^m$, and $k \ge m$, then for every $B \in \mathcal{I}$
   $$
   \lambda(A \cap T_b^{-k}(B)) = \lambda(A)\,\lambda(B).
   $$
2. (Error) If $A \in \mathcal{I}$ has $r$ interval pieces, then for every $B \in \mathcal{I}$ and every $k$
   $$
   \begin{aligned}
   &|\lambda(A \cap T_b^{-k}(B)) - \lambda(A)\,\lambda(B)| \\
   &\qquad \le \frac{r}{4\,b^k}.
   \end{aligned}
   $$
   The right-hand side does not depend on $B$.
3. (Mixing) The following three are equivalent.
   - (a) $b \ge 2$.
   - (b) $T_b$ is mixing.
   - (c) $T_b$ is ergodic.
:::

## 직관

$b = 10$이라 합시다. $T_{10}$은 소수점 아래의 첫 숫자를 지우고 나머지를 한 자리씩 당깁니다. $k$번 되풀이하면 처음 $k$자리가 사라지고, 점이 $B$에 드는지는 $k + 1$번째 자리부터의 숫자가 정합니다. 한편 $A$가 $[\tfrac{3}{10}, \tfrac{4}{10})$처럼 처음 $m$자리로 정해지는 집합이면, $k \ge m$일 때 "$x$가 $A$에 있다"와 "$T_{10}^k(x)$가 $B$에 있다"는 겹치지 않는 자리에 관한 말입니다. 그래서 두 확률이 정확히 곱해집니다. 이것이 (1)입니다.

$A$의 끝점이 눈금 위에 있지 않으면 끝점이 든 눈금 구간에서만 어긋남이 생깁니다. $[0, 1)$을 길이가 $\tfrac{1}{b^k}$인 눈금 구간으로 나누면 $T_b^{-k}(B)$는 모든 눈금 구간 안에 $B$를 줄여 놓은 똑같은 무늬를 그립니다. 무늬를 처음부터 통째로 지나온 눈금 구간에서는 어긋남이 남지 않고, 마지막에 무늬 하나를 지나다 만 만큼만 남습니다. 무늬의 크기가 $\tfrac{1}{b^k}$이므로 어긋남도 그 정도이고, 한 번 되풀이할 때마다 어림이 $b$배씩 좋아집니다.

$1$배 사상은 항등함수입니다. 아무것도 움직이지 않으니 섞일 수 없습니다.

## 증명

:::idea
$0$부터 $x$까지의 구간에서 생기는 어긋남 $F(x) = \lambda([0, x) \cap T_b^{-k}(B)) - x\,\lambda(B)$를 본다. 무늬가 되풀이되므로 $F$의 값은 $x$가 눈금 구간 안의 어디에 있는지로만 정해지고, 한 구간의 어긋남은 $F$의 두 값의 차이다. 두 값의 차는 $k = 0$일 때의 어긋남을 $\tfrac{1}{b^k}$배 한 것이라 $\tfrac{1}{4}$로 눌린다.
:::

:::hint
$P, B \in \mathcal{I}$이면 $\lambda(P \cap B) \le \min\{\lambda(P), \lambda(B)\}$이다. $\lambda(P \cap B) - \lambda(P)\,\lambda(B)$는 얼마보다 클 수 없는가?
:::

:::hint
$q = b^k$이라 하고 $x = \tfrac{j + y}{q}$로 쓰자($j$는 정수, $0 \le y \le 1$). $[0, x)$에 통째로 든 눈금 구간 $j$개는 $F(x)$에 얼마를 보태는가?
:::

:::proof
$T_b$가 보측변환이라는 것과 $T_b^k = T_{b^k}$은 [[measure-preserving-map-examples|보측변환의 예]]의 (2)의 (ii), (iii)이다. $q = b^k$으로 쓴다. $q$는 자연수이고 $T_b^{-k}(B) = T_q^{-1}(B)$이다. [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호는 "확률의 (n)"으로 인용한다.

**두 집합의 어긋남.** $P, B \in \mathcal{I}$이면
$$
|\lambda(P \cap B) - \lambda(P)\,\lambda(B)| \le \frac{1}{4}
$$
임을 보인다. $\lambda(P)$와 $\lambda(B)$ 가운데 크지 않은 것을 $u$, 다른 것을 $v$라 하자. $0 \le u \le v$이고 $\lambda(P \cap B) \le u$이므로
$$
\begin{aligned}
&\lambda(P \cap B) - \lambda(P)\,\lambda(B) \\
&\quad \le u - uv \le u - u^2 \\
&\quad = \tfrac{1}{4} - \bigl(u - \tfrac{1}{2}\bigr)^2 \le \tfrac{1}{4}
\end{aligned}
$$
이다. $B' = [0, 1) - B$라 하면 $\lambda(B') = 1 - \lambda(B)$이고 $\lambda(P \cap B') = \lambda(P) - \lambda(P \cap B)$이므로
$$
\begin{aligned}
&\lambda(P \cap B') - \lambda(P)\,\lambda(B') \\
&\quad = -\bigl(\lambda(P \cap B) \\
&\qquad\qquad - \lambda(P)\,\lambda(B)\bigr)
\end{aligned}
$$
이다. 방금 보인 것을 $P$와 $B'$에 쓰면 왼쪽도 $\tfrac{1}{4}$ 이하이다.

**어긋남의 함수.** $B \in \mathcal{I}$를 고정하고 $0 \le x \le 1$, $0 \le y \le 1$에서
$$
\begin{aligned}
F(x) &= \lambda([0, x) \cap T_q^{-1}(B)) \\
&\quad - x\,\lambda(B), \\
G(y) &= \lambda([0, y) \cap B) - y\,\lambda(B)
\end{aligned}
$$
로 두자. $j$가 $0 \le j < q$인 정수이고 $0 \le y \le 1$이면
$$
F\Bigl(\frac{j + y}{q}\Bigr) = \frac{1}{q}\,G(y)
$$
임을 보인다. $0 \le i < q$인 정수 $i$와 $z \in [0, 1)$에 대하여 $T_q\bigl(\tfrac{i + z}{q}\bigr) = (i + z) - \lfloor i + z \rfloor = z$이다. 그러므로 $\bigl[\tfrac{i}{q}, \tfrac{i + y}{q}\bigr) \cap T_q^{-1}(B)$는 $z \in [0, y) \cap B$인 $\tfrac{i + z}{q}$ 전체의 집합이다. $[0, y) \cap B$의 구간 조각 $[c, d)$마다 $\bigl[\tfrac{i + c}{q}, \tfrac{i + d}{q}\bigr)$이 하나씩 나오므로 그 길이는 $\tfrac{1}{q} \lambda([0, y) \cap B)$이다. $y = 1$이면 $\tfrac{1}{q} \lambda(B)$이다. $\bigl[0, \tfrac{j + y}{q}\bigr)$은 $0 \le i < j$인 $\bigl[\tfrac{i}{q}, \tfrac{i+1}{q}\bigr)$들과 $\bigl[\tfrac{j}{q}, \tfrac{j + y}{q}\bigr)$의 서로소인 합집합이므로
$$
\begin{aligned}
&F\Bigl(\frac{j + y}{q}\Bigr) \\
&\quad = \frac{j}{q}\,\lambda(B) + \frac{1}{q}\,\lambda([0, y) \cap B) \\
&\qquad - \frac{j + y}{q}\,\lambda(B) \\
&\quad = \frac{1}{q}\,G(y)
\end{aligned}
$$
이다.

**구간 하나.** $0 \le a \le a' \le 1$이고 $A = [a, a')$이라 하자. $A \cap T_q^{-1}(B)$는 $[0, a') \cap T_q^{-1}(B)$에서 $[0, a) \cap T_q^{-1}(B)$를 뺀 것이므로 확률의 (2)의 (iii)에 의해
$$
\begin{aligned}
&\lambda(A \cap T_q^{-1}(B)) - \lambda(A)\,\lambda(B) \\
&\qquad = F(a') - F(a)
\end{aligned}
$$
이다.

**(1)** $A$가 $\bigl[\tfrac{i}{b^m}, \tfrac{i+1}{b^m}\bigr)$ 하나이면 두 끝점은 $\tfrac{i b^{k-m}}{q}$과 $\tfrac{(i+1) b^{k-m}}{q}$, 곧 $\tfrac{1}{q}$의 정수배이다. $j$가 $0 \le j < q$인 정수이면 $F(\tfrac{j}{q}) = \tfrac{1}{q} G(0) = 0$이고, $F(1) = \tfrac{1}{q} G(1) = 0$이다($j = q - 1$, $y = 1$). 따라서 등식이 성립한다. 서로 다른 $i$의 구간은 서로소이므로 합집합에서는 확률의 (2)의 (ii)로 더하면 된다. 빈 합집합이면 양변이 $0$이다.

**(2)** 먼저 $0 \le y \le y' \le 1$이면 $P = [y, y')$에 대하여
$$
\begin{aligned}
&G(y') - G(y) \\
&\quad = \lambda(P \cap B) - \lambda(P)\,\lambda(B)
\end{aligned}
$$
이므로 $|G(y') - G(y)| \le \tfrac{1}{4}$이다. $y > y'$일 때에도 두 수를 바꾸어 같은 부등식을 얻는다. $[0, 1]$의 모든 수는 $0 \le j < q$인 정수 $j$와 $0 \le y \le 1$로 $\tfrac{j + y}{q}$ 꼴로 쓸 수 있으므로($1$보다 작으면 $j$는 $q$배의 바닥이고, $1$이면 $j = q - 1$, $y = 1$이다) $A = [a, a')$이면
$$
\begin{aligned}
&|\lambda(A \cap T_q^{-1}(B)) - \lambda(A)\,\lambda(B)| \\
&\quad = |F(a') - F(a)| \le \frac{1}{4q}
\end{aligned}
$$
이다. 구간 조각이 $r$개인 $A$에서는 조각마다의 어긋남을 확률의 (2)의 (ii)로 더하고 삼각부등식을 쓴다. $r = 0$이면 $A = \emptyset$이고 양변이 $0$이다.

**(3)** (a)이면 (b)이다. $b \ge 2$이면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $b^k \ge 1 + k(b - 1) > k$이므로, $A \in \mathcal{I}$의 구간 조각이 $r$개일 때 모든 자연수 $k$에서 (2)의 오른쪽은 $\tfrac{r}{4k}$ 이하이고 $0$으로 수렴한다([[archimedean-property|아르키메데스 성질]]의 (3)과 [[squeeze-lemma|조임 정리]]의 (1)). 따라서 $\mathcal{I}$의 모든 원소 $A$, $B$에서 $\lambda(A \cap T_b^{-k}(B))$는 $\lambda(A)\,\lambda(B)$로 수렴한다.

(b)이면 (c)인 것은 [[mixing-map|섞임 보측변환]]의 (3)의 (i)이다.

(c)이면 (a)이다. $b = 1$이면 $T_1$은 항등함수이므로 $A = [0, \tfrac{1}{2})$에서 $T_1^{-1}(A) = A$이고 $\lambda(A) = \tfrac{1}{2}$이다. [[ergodic-map|에르고딕 보측변환]]의 (4)의 (iii)에 의해 $T_1$은 에르고딕이 아니다.
:::

## 예시와 반례

:::example[눈금에 놓이지 않는 끝점]
$b = 2$, $A = [0, \tfrac{1}{3})$, $B = [0, \tfrac{1}{2})$이라 합시다. $\lambda(A)\,\lambda(B) = \tfrac{1}{6}$입니다. $T_2^{-1}(B) = [0, \tfrac{1}{4}) \cup [\tfrac{1}{2}, \tfrac{3}{4})$이므로 $k = 1$에서 상관은 $\tfrac{1}{4}$입니다. $T_2^{-2}(B)$는 $[0, \tfrac{1}{8})$, $[\tfrac{1}{4}, \tfrac{3}{8})$, $[\tfrac{1}{2}, \tfrac{5}{8})$, $[\tfrac{3}{4}, \tfrac{7}{8})$의 합집합이므로 $k = 2$에서 상관은 $\tfrac{1}{8} + (\tfrac{1}{3} - \tfrac{1}{4}) = \tfrac{5}{24}$입니다.

곱과의 차는 $k = 0, 1, 2$에서 $\tfrac{1}{6}$, $\tfrac{1}{12}$, $\tfrac{1}{24}$이고, 모든 $k$에서 $\tfrac{1}{6 \cdot 2^k}$입니다. $\tfrac{1}{3}$이 눈금 구간 안에서 놓인 자리 $y$는 $k$가 짝수이면 $\tfrac{1}{3}$, 홀수이면 $\tfrac{2}{3}$이고, 증명의 $G$는 $G(\tfrac{1}{3}) = \tfrac{1}{3} - \tfrac{1}{6} = \tfrac{1}{6}$, $G(\tfrac{2}{3}) = \tfrac{1}{2} - \tfrac{1}{3} = \tfrac{1}{6}$이기 때문입니다. (2)가 주는 한계 $\tfrac{1}{4 \cdot 2^k}$보다 작습니다.
:::

:::example[오차의 한계에 닿는 경우]
$A = \bigl[0, \tfrac{1}{2b^k}\bigr)$, $B = [0, \tfrac{1}{2})$이라 합시다. $x \in A$이면 $b^k x < \tfrac{1}{2}$이므로 $T_b^k(x) = b^k x \in B$입니다. 따라서 $A \subseteq T_b^{-k}(B)$이고
$$
\begin{aligned}
&\lambda(A \cap T_b^{-k}(B)) - \lambda(A)\,\lambda(B) \\
&\quad = \frac{1}{2b^k} - \frac{1}{4b^k} = \frac{1}{4b^k}
\end{aligned}
$$
입니다. $A$의 구간 조각은 하나이므로 (2)의 등호가 성립하고, 상수 $\tfrac{1}{4}$을 더 줄일 수 없습니다.
:::

:::counterexample[출발점 0의 방문 비율]
$b \ge 2$이고 $A = [0, \tfrac{1}{2})$이라 합시다. $T_b(0) = 0$이므로 $0$에서 출발하면 모든 $n$에서 $\operatorname{Av}_n \chi_A(0) = 1$이고, $\lambda(A) = \tfrac{1}{2}$로 가지 않습니다. 무리수 회전은 섞임이 아니지만 구간을 방문하는 비율이 모든 출발점에서 길이로 갔습니다([[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (1)). $b$배 사상은 섞임이지만 그렇지 않은 출발점이 있습니다. 섞임은 집합의 확률에 관한 성질이고, 점 하나의 궤도에 관해 바로 말해 주지는 않습니다.
:::

## 확인 질문

:::check[(2)의 어림을 $A$에 기대지 않게 바꿀 수 있는가?]
$A$의 구간 조각의 수를 잊고 $k$만으로 누를 수는 없습니다. $k$를 먼저 정하고 $B = [0, \tfrac{1}{2})$, $A = T_b^{-k}(B)$로 둡시다. $\lambda(A) = \tfrac{1}{2}$이고 $A \cap T_b^{-k}(B) = A$이므로 상관은 $\tfrac{1}{2}$, 곱은 $\tfrac{1}{4}$이고 차는 $k$가 아무리 커도 $\tfrac{1}{4}$입니다. 이때 $A$는 구간 $\bigl[\tfrac{2j}{2b^k}, \tfrac{2j+1}{2b^k}\bigr)$ $b^k$개로 이루어지므로 (2)의 오른쪽도 $\tfrac{b^k}{4b^k} = \tfrac{1}{4}$입니다. 섞임은 $A$와 $B$를 정한 다음 $k$를 키우는 말입니다.
:::

:::check[$b \ge 2$이면 $b$배 한 뒤 $\beta$만큼 돌리는 사상 $R_\beta \circ T_b$도 섞임인가?]
그렇습니다. $S = R_\beta \circ T_b$는 보측변환의 합성이므로 보측변환입니다. $T_b(R_c(x))$와 $bx + bc$의 차는 정수이므로 $T_b \circ R_c = R_{bc} \circ T_b$입니다. 이것을 되풀이해 쓰면 $k$마다 $S^k = R_{c_k} \circ T_b^k$인 실수 $c_k$가 있습니다($c_0 = 0$, $c_{k+1} = b c_k + \beta$로 두면 됩니다). 그러면 $S^{-k}(B) = T_b^{-k}(B_k)$, $B_k = R_{c_k}^{-1}(B)$이고 $\lambda(B_k) = \lambda(B)$입니다. $B_k$는 $k$마다 다르지만 (2)의 오른쪽이 $B$에 기대지 않으므로 차는 여전히 $\tfrac{r}{4b^k}$ 이하이고 $0$으로 갑니다.
:::
