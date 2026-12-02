---
title: 직사각형 위의 다르부 합
title_en: Darboux Sums on a Rectangle
aliases: [직사각형 위의 다르부 하합, 직사각형 위의 다르부 상합, 이차원 다르부 합, 반복 하한, 반복 상한, Darboux sums on a rectangle, iterated infimum, iterated supremum]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 유계함수 f 와 I × J 의 분할 (P, Q) 에 대해, 작은 직사각형마다 f 의 값의 하한과 상한을 넓이와 곱해 더한 하합 L(P, Q, f) 와 상합 U(P, Q, f) 를 정의한다. I × J 의 부분집합 위의 하한·상한의 성질(부분집합, 합, 상수배, 진동), 반복 하한과 반복 상한, 두 순서의 이중 합 꼴, 다르부 합의 범위와 차, 한 변수의 다르부 합으로 다시 쓰는 식, 한 점을 지나는 선분 위의 함수의 다르부 합을 함께 진술한다."
requires: [set, subset, function, cartesian-product, image-and-preimage, recursion-theorem, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, supremum-and-arithmetic, real-valued-function, bounded-function, interval, finite-sum-of-reals, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, finite-double-sum-of-reals, partition-of-a-rectangle]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, Definition 10.1.1 뒤의 다르부 합의 정의와 Proposition 10.1.2 (p.92–93); 10.1.6 소절, Exercise 10.1.11 (p.102); 10.2절, Theorem 10.2.2 의 증명 (p.105)"
    checked: original
    note: "출처(p.92)는 ℝⁿ 의 닫힌 직사각형 R 위의 유계함수 f 와 작은 직사각형이 R_1, …, R_N 인 분할 P 에 대해 m_i = inf{f(x) : x ∈ R_i}, M_i = sup{f(x) : x ∈ R_i}, L(P, f) = Σ_{i=1}^N m_iV(R_i), U(P, f) = Σ_{i=1}^N M_iV(R_i) 로 정의하고 lower Darboux sum, upper Darboux sum 이라 부른다. 이 항목은 n = 2 인 경우를 작은 직사각형의 쌍 (i, j) 위의 이중 합으로 정의하고, 기호에 두 분할을 모두 적어 L(P, Q, f), U(P, Q, f) 로 쓴다. (6)의 둘째 문장은 출처 Proposition 10.1.2(p.92–93, m V(R) ≤ L(P, f) ≤ U(P, f) ≤ M V(R))의 n = 2 판이고, 출처도 m ≤ m_i ≤ M_i ≤ M 과 부피의 합으로 증명한다. 출처 Theorem 10.2.2 의 증명(p.105)은 L((P, P′), f) = Σ_{i=1}^N (Σ_{j=1}^K m_{i,j}V(R′_j)) V(R_i) 로 고쳐 쓰고(이 항목의 (5)의 꼴), m_j(x) = inf_{y∈R′_j} f(x, y) 를 두어 x ∈ R_i 이면 m_{i,j} ≤ m_j(x) 라는 부등식을 쓴다. 이 항목의 (4)와 (8)은 그 m_j(x) 에 해당하는 φ_j 에 대해 m_{i,j} 가 φ_j 의 작은 구간 위의 하한과 같다는 등식으로 진술한 것이다. (1)–(3)은 리만 적분 강의의 supremum-of-function-values 의 (1)–(5)를 정의역이 I × J 의 부분집합인 함수에 대해 다시 진술해 증명한 것이다. 반례 '하한과 상한을 섞은 반복'의 함수(x = y 이면 1, 아니면 0)는 출처 Exercise 10.1.11 a)(p.102)의 함수와 같은 함수이고, 출처는 그 함수가 [0, 1] × [0, 1] 에서 적분가능함을 보이고 적분을 구하라고 묻는다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.4, trench_real_analysis.tex:31602–31629; Example 7.1.2, trench_real_analysis.tex:31692–31770"
    checked: original
    note: "Trench 는 Definition 7.1.4 에서 상합을 S(P) = Σ_{j=1}^k M_jV(R_j), 하합을 s(P) = Σ_{j=1}^k m_jV(R_j) 로 쓰고 상적분·하적분을 그 하한·상한으로 정의한다. Example 7.1.2 는 [a, b] × [c, d] 위의 f(x, y) = x + y 에서 작은 직사각형 [x_{i−1}, x_i] × [y_{j−1}, y_j] 위의 최댓값과 최솟값을 x_i + y_j 와 x_{i−1} + y_{j−1} 로 적고 상합과 하합을 이중 합으로 쓴다. 예시 '한 변수씩 내려가는 함수의 다르부 합'은 같은 발상(한 변수씩의 함수의 합이라 작은 직사각형의 모서리에서 하한과 상한이 나온다)의 계산이다. 확인 질문 '$[0, 1] \\times [0, 1]$ 위의 $f(x, y) = x + y$와 $Q = \\{0, 1\\}$에서 (8)의 $\\varphi_1$은 어떤 함수인가?'의 함수는 Example 7.1.2 의 함수와 같은 함수이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반복 하한 등식, 퇴화 경우 배제 a < b·c < d). 독립 검토 없음"
added: 2026-12-01
---

:::statement
함수, 곱집합, 상 $f(D) = \{f(p) : p \in D\}$는 [[function]], [[cartesian-product]], [[image-and-preimage]]의 것이고, 상계, 하계, 유계(집합에 대하여), 상한 $\sup$, 하한 $\inf$는 [[upper-bound-and-supremum]]의 것이며, 실수 $k$와 집합 $A$에 대한 집합 $kA$는 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 것이다. 절댓값은 [[absolute-value]]의 것이다. 정의역이 $\mathbb{R}$의 부분집합인 실함수, 그 유계, 그 다르부 합 $L(P, g)$, $U(P, g)$와 $m_i(g)$, $M_i(g)$는 [[real-valued-function]], [[bounded-function]], [[darboux-sums]]의 것이다. $I \times J$의 분할, 그 점, 작은 직사각형과 넓이는 [[partition-of-a-rectangle]]의 것이고, 이중 합은 [[finite-double-sum-of-reals]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이다.

**$I \times J$ 위의 함수.** 함수 $f : I \times J \to \mathbb{R}$의 점 $p = (x, y)$에서의 값을 $f(p)$ 또는 $f(x, y)$로 쓴다. 함수 $f, g : I \times J \to \mathbb{R}$와 실수 $k$에 대하여 $f + g$, $f - g$, $kf$는 $(x, y)$에서의 값이 각각 $f(x, y) + g(x, y)$, $f(x, y) - g(x, y)$, $k\,f(x, y)$인 함수 $I \times J \to \mathbb{R}$이고([[recursion-theorem]]의 (1)로 정한 함수), 값이 $k$인 상수함수는 모든 점에서의 값이 $k$인 함수 $I \times J \to \mathbb{R}$이다.

**유계.** 함수 $f : I \times J \to \mathbb{R}$가 **유계**(bounded)인 것은 정확히 집합 $f(I \times J)$가 유계일 때이다.

**다르부 합.** $f : I \times J \to \mathbb{R}$가 유계이고 $(P, Q)$가 $I \times J$의 분할이며, $P$의 점이 $x_0, \dots, x_n$, $Q$의 점이 $y_0, \dots, y_m$이라 하자. $1 \le i \le n$, $1 \le j \le m$인 쌍 $(i, j)$마다
$$
\begin{gathered}
m_{i,j} = \inf f\bigl([x_{i-1}, x_i] \times [y_{j-1}, y_j]\bigr), \\
M_{i,j} = \sup f\bigl([x_{i-1}, x_i] \times [y_{j-1}, y_j]\bigr)
\end{gathered}
$$
로 두고(아래 (1)에 의해 둘 다 있다)
$$
\begin{gathered}
L(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} m_{i,j}\,\Delta x_i \Delta y_j, \\
U(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} M_{i,j}\,\Delta x_i \Delta y_j
\end{gathered}
$$
를 $f$의 $(P, Q)$에 대한 **다르부 하합**(lower Darboux sum)과 **다르부 상합**(upper Darboux sum)이라 한다. 둘을 함께 직사각형 위의 **다르부 합**이라 한다. $m_{i,j}$, $M_{i,j}$는 $(P, Q)$와 $f$에 따라 정해지고, 함수가 둘 이상이면 $m_{i,j}(f)$, $M_{i,j}(f)$로 쓴다. 인수가 셋인 $L(P, Q, f)$, $U(P, Q, f)$는 인수가 둘인 1차원의 다르부 합 $L(P, g)$, $U(P, g)$와 다른 기호이다. $f$가 유계가 아니면 다르부 합을 정의하지 않는다.

다음이 성립한다. (1)–(4)에서 $f$, $g : I \times J \to \mathbb{R}$는 유계이고 $D$는 $I \times J$의 공집합이 아닌 부분집합이다.

1. (값의 집합의 하한과 상한)
   - (i) $f(D)$는 공집합이 아니고 유계이며, $\inf f(D)$와 $\sup f(D)$가 있다. $D$의 모든 점 $p$에서 $\inf f(D) \le f(p) \le \sup f(D)$이다.
   - (ii) 실수 $c$가 $D$의 모든 점 $p$에서 $c \le f(p)$를 만족하면 $c \le \inf f(D)$이고, 실수 $C$가 $D$의 모든 점 $p$에서 $f(p) \le C$를 만족하면 $\sup f(D) \le C$이다.
   - (iii) (부분집합) $A$가 $D$의 공집합이 아닌 부분집합이면 $\inf f(D) \le \inf f(A) \le \sup f(A) \le \sup f(D)$이다.
   - (iv) 함수 $h : I \times J \to \mathbb{R}$가 유계인 것은 정확히 $I \times J$의 모든 점 $p$에서 $|h(p)| \le \beta$인 실수 $\beta$가 있을 때이다.
2. (합, 상수배, 크기 비교) 실수 $k$에 대하여 $f + g$, $f - g$, $kf$는 유계이다. 그리고
   - (i) $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$이고 $\inf f(D) + \inf g(D) \le \inf (f + g)(D)$이다.
   - (ii) 집합의 등식 $(kf)(D) = k\,f(D)$가 성립한다. $0 < k$이면 $\sup (kf)(D) = k \sup f(D)$이고 $\inf (kf)(D) = k \inf f(D)$이다. $k < 0$이면 $\sup (kf)(D) = k \inf f(D)$이고 $\inf (kf)(D) = k \sup f(D)$이다. $k = 0$이면 $\sup (kf)(D) = \inf (kf)(D) = 0$이다.
   - (iii) $D$의 모든 점 $p$에서 $f(p) \le g(p)$이면 $\inf f(D) \le \inf g(D)$이고 $\sup f(D) \le \sup g(D)$이다.
3. (진동) 실수 $r$에 대하여 다음 세 조건은 서로 같은 말이다.
   - (i) $\sup f(D) - \inf f(D) \le r$이다.
   - (ii) $D$의 모든 점 $p$, $q$에서 $f(p) - f(q) \le r$이다.
   - (iii) $D$의 모든 점 $p$, $q$에서 $|f(p) - f(q)| \le r$이다.

   특히 $0 \le \sup f(D) - \inf f(D)$이다.
4. (반복 하한과 반복 상한) $A$를 $I$의 공집합이 아닌 부분집합, $B$를 $J$의 공집합이 아닌 부분집합이라 하자. $A$의 원소 $x$마다 $\{x\} \times B$는 $I \times J$의 공집합이 아닌 부분집합이고, $B$의 원소 $y$마다 $A \times \{y\}$도 그렇다. 함수 $\varphi, \Phi : A \to \mathbb{R}$와 $\psi, \Psi : B \to \mathbb{R}$를
   $$
   \begin{gathered}
   \varphi(x) = \inf f(\{x\} \times B), \\
   \Phi(x) = \sup f(\{x\} \times B), \\
   \psi(y) = \inf f(A \times \{y\}), \\
   \Psi(y) = \sup f(A \times \{y\})
   \end{gathered}
   $$
   로 정하면, 네 함수는 유계이고 $A$의 모든 원소 $x$와 $B$의 모든 원소 $y$에서
   $$
   \begin{aligned}
   \inf f(A \times B) &\le \varphi(x) \le \Phi(x) \\
   &\le \sup f(A \times B), \\
   \inf f(A \times B) &\le \psi(y) \le \Psi(y) \\
   &\le \sup f(A \times B)
   \end{aligned}
   $$
   이며
   $$
   \begin{aligned}
   \inf f(A \times B) &= \inf \varphi(A) \\
   &= \inf \psi(B), \\
   \sup f(A \times B) &= \sup \Phi(A) \\
   &= \sup \Psi(B)
   \end{aligned}
   $$
   이다.

(5)–(10)에서 $f : I \times J \to \mathbb{R}$는 유계이고, $(P, Q)$는 점이 $x_0, \dots, x_n$과 $y_0, \dots, y_m$인 $I \times J$의 분할이다.

5. (두 순서의 꼴)
   $$
   \begin{aligned}
   &L(P, Q, f) \\
   &\quad = \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} m_{i,j} \Delta y_j \Bigr) \Delta x_i \\
   &\quad = \sum_{j=1}^{m} \Bigl( \sum_{i=1}^{n} m_{i,j} \Delta x_i \Bigr) \Delta y_j \\
   &\quad = \sum_{j=1}^{m} \sum_{i=1}^{n} m_{i,j}\,\Delta x_i \Delta y_j
   \end{aligned}
   $$
   이고, $U(P, Q, f)$도 $m_{i,j}$를 $M_{i,j}$로 바꾸어 같다.
6. (값과 하한·상한, 다르부 합의 범위) $(i, j)$번째 작은 직사각형의 모든 점 $p$에서 $m_{i,j} \le f(p) \le M_{i,j}$이다. 실수 $m$, $M$이 $I \times J$의 모든 점 $p$에서 $m \le f(p) \le M$을 만족하면, 모든 쌍 $(i, j)$에서 $m \le m_{i,j} \le M_{i,j} \le M$이고
   $$
   \begin{aligned}
   &m(b - a)(d - c) \\
   &\quad \le L(P, Q, f) \le U(P, Q, f) \\
   &\quad \le M(b - a)(d - c)
   \end{aligned}
   $$
   이다. 특히 $m = \inf f(I \times J)$, $M = \sup f(I \times J)$로 둘 수 있다.
7. (상합과 하합의 차)
   $$
   \begin{aligned}
   &U(P, Q, f) - L(P, Q, f) \\
   &= \sum_{i=1}^{n} \sum_{j=1}^{m} (M_{i,j} - m_{i,j})\,\Delta x_i \Delta y_j
   \end{aligned}
   $$
   이고, 이 값은 $0$ 이상이다.
8. (한 변수의 다르부 합으로 쓰기) $1 \le j \le m$인 $j$마다 함수 $\varphi_j, \Phi_j : [a, b] \to \mathbb{R}$를
   $$
   \begin{gathered}
   \varphi_j(x) = \inf f\bigl(\{x\} \times [y_{j-1}, y_j]\bigr), \\
   \Phi_j(x) = \sup f\bigl(\{x\} \times [y_{j-1}, y_j]\bigr)
   \end{gathered}
   $$
   로 정하고, $1 \le i \le n$인 $i$마다 함수 $\psi_i, \Psi_i : [c, d] \to \mathbb{R}$를
   $$
   \begin{gathered}
   \psi_i(y) = \inf f\bigl([x_{i-1}, x_i] \times \{y\}\bigr), \\
   \Psi_i(y) = \sup f\bigl([x_{i-1}, x_i] \times \{y\}\bigr)
   \end{gathered}
   $$
   로 정하자. $\varphi_j$, $\Phi_j$는 $Q$와 $j$로 정해지고 $P$에 따라 달라지지 않으며, $\psi_i$, $\Psi_i$는 $P$와 $i$로 정해지고 $Q$에 따라 달라지지 않는다. 이 함수들은 유계이고, 모든 쌍 $(i, j)$에서 $m_{i,j}$는 $P$의 $i$번째 작은 구간 위의 $\inf \varphi_j([x_{i-1}, x_i])$이자 $Q$의 $j$번째 작은 구간 위의 $\inf \psi_i([y_{j-1}, y_j])$이며, $M_{i,j}$는 $\sup \Phi_j([x_{i-1}, x_i])$이자 $\sup \Psi_i([y_{j-1}, y_j])$이다. 따라서
   $$
   \begin{aligned}
   L(P, Q, f) &= \sum_{j=1}^{m} L(P, \varphi_j)\,\Delta y_j \\
   &= \sum_{i=1}^{n} L(Q, \psi_i)\,\Delta x_i, \\
   U(P, Q, f) &= \sum_{j=1}^{m} U(P, \Phi_j)\,\Delta y_j \\
   &= \sum_{i=1}^{n} U(Q, \Psi_i)\,\Delta x_i
   \end{aligned}
   $$
   이다. 여기서 $L(P, \varphi_j)$, $U(P, \Phi_j)$는 $[a, b]$의 분할 $P$에 대한 1차원의 다르부 합이고, $L(Q, \psi_i)$, $U(Q, \Psi_i)$는 $[c, d]$의 분할 $Q$에 대한 것이다.
9. (상수함수와 가장 간단한 분할) $f$가 값이 $k$인 상수함수이면 모든 쌍에서 $m_{i,j} = M_{i,j} = k$이고 $L(P, Q, f) = U(P, Q, f) = k(b - a)(d - c)$이다. 분할이 $(\{a, b\}, \{c, d\})$이면 $L(\{a, b\}, \{c, d\}, f) = \inf f(I \times J) \cdot (b - a)(d - c)$이고 $U(\{a, b\}, \{c, d\}, f) = \sup f(I \times J) \cdot (b - a)(d - c)$이다.
10. (한 점을 지나는 선분 위의 함수) $x \in I$이면, $y$에서의 값이 $f(x, y)$인 함수 $u : J \to \mathbb{R}$는 유계이고, $Q$의 $j$번째 작은 구간에 대한 [[darboux-sums]]의 $m_j(u)$, $M_j(u)$는 $1 \le j \le m$에서 $m_j(u) = \varphi_j(x)$, $M_j(u) = \Phi_j(x)$이다. 따라서
   $$
   \begin{gathered}
   \sum_{j=1}^{m} \varphi_j(x)\,\Delta y_j = L(Q, u), \\
   \sum_{j=1}^{m} \Phi_j(x)\,\Delta y_j = U(Q, u)
   \end{gathered}
   $$
   이다. 같은 방식으로 $y \in J$이면, $x$에서의 값이 $f(x, y)$인 함수 $w : I \to \mathbb{R}$는 유계이고 $1 \le i \le n$에서 $m_i(w) = \psi_i(y)$, $M_i(w) = \Psi_i(y)$이며, $\sum_{i=1}^{n} \psi_i(y)\,\Delta x_i = L(P, w)$, $\sum_{i=1}^{n} \Psi_i(y)\,\Delta x_i = U(P, w)$이다. 여기서 $u$, $w$는 이 번호 안에서만 쓰는 이름이다.
:::

:::english
Functions, Cartesian products and images $f(D) = \{f(p) : p \in D\}$ are those of the entries on functions, Cartesian products and images and preimages; upper and lower bounds, boundedness of sets, the supremum $\sup$ and the infimum $\inf$ are those of the entry on upper bounds and suprema; and the set $kA$ for a real number $k$ and a set $A$ is that of the entry on suprema and arithmetic operations. Absolute values are those of the entry on absolute values. Real-valued functions whose domain is a subset of $\mathbb{R}$, their boundedness, and their Darboux sums $L(P, g)$, $U(P, g)$ with $m_i(g)$, $M_i(g)$ are those of the entries on real-valued functions, bounded functions and Darboux sums. Partitions of $I \times J$, their points, subrectangles and areas are those of the entry on partitions of a rectangle, and double sums are those of the entry on finite double sums of real numbers. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, and $I = [a, b]$, $J = [c, d]$.

**Functions on $I \times J$.** The value of a function $f : I \times J \to \mathbb{R}$ at a point $p = (x, y)$ is written $f(p)$ or $f(x, y)$. For functions $f, g : I \times J \to \mathbb{R}$ and a real number $k$, $f + g$, $f - g$ and $kf$ are the functions $I \times J \to \mathbb{R}$ whose values at $(x, y)$ are $f(x, y) + g(x, y)$, $f(x, y) - g(x, y)$ and $k\,f(x, y)$ (functions defined by item (1) of the recursion theorem), and the constant function with value $k$ is the function $I \times J \to \mathbb{R}$ whose value at every point is $k$.

**Boundedness.** A function $f : I \times J \to \mathbb{R}$ is **bounded** exactly when the set $f(I \times J)$ is bounded.

**Darboux sums.** Let $f : I \times J \to \mathbb{R}$ be bounded and $(P, Q)$ a partition of $I \times J$, where the points of $P$ are $x_0, \dots, x_n$ and those of $Q$ are $y_0, \dots, y_m$. For each pair $(i, j)$ with $1 \le i \le n$, $1 \le j \le m$, put
$$
\begin{gathered}
m_{i,j} = \inf f\bigl([x_{i-1}, x_i] \times [y_{j-1}, y_j]\bigr), \\
M_{i,j} = \sup f\bigl([x_{i-1}, x_i] \times [y_{j-1}, y_j]\bigr)
\end{gathered}
$$
(both exist by item (1) below). The numbers
$$
\begin{gathered}
L(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} m_{i,j}\,\Delta x_i \Delta y_j, \\
U(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} M_{i,j}\,\Delta x_i \Delta y_j
\end{gathered}
$$
are called the **lower Darboux sum** and the **upper Darboux sum** of $f$ for $(P, Q)$, together the **Darboux sums** on the rectangle. The numbers $m_{i,j}$, $M_{i,j}$ depend on $(P, Q)$ and $f$; when there is more than one function we write $m_{i,j}(f)$, $M_{i,j}(f)$. The three-argument symbols $L(P, Q, f)$, $U(P, Q, f)$ are different from the two-argument one-dimensional Darboux sums $L(P, g)$, $U(P, g)$. If $f$ is not bounded, Darboux sums are not defined.

The following hold. In (1)–(4), $f$, $g : I \times J \to \mathbb{R}$ are bounded and $D$ is a nonempty subset of $I \times J$.

1. (Infimum and supremum of the set of values)
   - (i) $f(D)$ is nonempty and bounded, and $\inf f(D)$ and $\sup f(D)$ exist. For every point $p$ of $D$, $\inf f(D) \le f(p) \le \sup f(D)$.
   - (ii) If a real number $c$ satisfies $c \le f(p)$ for every point $p$ of $D$, then $c \le \inf f(D)$; if a real number $C$ satisfies $f(p) \le C$ for every point $p$ of $D$, then $\sup f(D) \le C$.
   - (iii) (Subsets) If $A$ is a nonempty subset of $D$, then $\inf f(D) \le \inf f(A) \le \sup f(A) \le \sup f(D)$.
   - (iv) A function $h : I \times J \to \mathbb{R}$ is bounded exactly when there is a real number $\beta$ with $|h(p)| \le \beta$ for every point $p$ of $I \times J$.
2. (Sums, constant multiples, comparison) For a real number $k$, the functions $f + g$, $f - g$ and $kf$ are bounded. Moreover:
   - (i) $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$ and $\inf f(D) + \inf g(D) \le \inf (f + g)(D)$.
   - (ii) The set equality $(kf)(D) = k\,f(D)$ holds. If $0 < k$, then $\sup (kf)(D) = k \sup f(D)$ and $\inf (kf)(D) = k \inf f(D)$. If $k < 0$, then $\sup (kf)(D) = k \inf f(D)$ and $\inf (kf)(D) = k \sup f(D)$. If $k = 0$, then $\sup (kf)(D) = \inf (kf)(D) = 0$.
   - (iii) If $f(p) \le g(p)$ for every point $p$ of $D$, then $\inf f(D) \le \inf g(D)$ and $\sup f(D) \le \sup g(D)$.
3. (Oscillation) For a real number $r$, the following three conditions are equivalent.
   - (i) $\sup f(D) - \inf f(D) \le r$.
   - (ii) $f(p) - f(q) \le r$ for all points $p$, $q$ of $D$.
   - (iii) $|f(p) - f(q)| \le r$ for all points $p$, $q$ of $D$.

   In particular $0 \le \sup f(D) - \inf f(D)$.
4. (Iterated infima and suprema) Let $A$ be a nonempty subset of $I$ and $B$ a nonempty subset of $J$. For each element $x$ of $A$, $\{x\} \times B$ is a nonempty subset of $I \times J$, and so is $A \times \{y\}$ for each element $y$ of $B$. If the functions $\varphi, \Phi : A \to \mathbb{R}$ and $\psi, \Psi : B \to \mathbb{R}$ are defined by
   $$
   \begin{gathered}
   \varphi(x) = \inf f(\{x\} \times B), \\
   \Phi(x) = \sup f(\{x\} \times B), \\
   \psi(y) = \inf f(A \times \{y\}), \\
   \Psi(y) = \sup f(A \times \{y\}),
   \end{gathered}
   $$
   then the four functions are bounded, for every element $x$ of $A$ and every element $y$ of $B$
   $$
   \begin{aligned}
   \inf f(A \times B) &\le \varphi(x) \le \Phi(x) \\
   &\le \sup f(A \times B), \\
   \inf f(A \times B) &\le \psi(y) \le \Psi(y) \\
   &\le \sup f(A \times B),
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   \inf f(A \times B) &= \inf \varphi(A) \\
   &= \inf \psi(B), \\
   \sup f(A \times B) &= \sup \Phi(A) \\
   &= \sup \Psi(B) .
   \end{aligned}
   $$

In (5)–(10), $f : I \times J \to \mathbb{R}$ is bounded and $(P, Q)$ is a partition of $I \times J$ with points $x_0, \dots, x_n$ and $y_0, \dots, y_m$.

5. (The two orders)
   $$
   \begin{aligned}
   &L(P, Q, f) \\
   &\quad = \sum_{i=1}^{n} \Bigl( \sum_{j=1}^{m} m_{i,j} \Delta y_j \Bigr) \Delta x_i \\
   &\quad = \sum_{j=1}^{m} \Bigl( \sum_{i=1}^{n} m_{i,j} \Delta x_i \Bigr) \Delta y_j \\
   &\quad = \sum_{j=1}^{m} \sum_{i=1}^{n} m_{i,j}\,\Delta x_i \Delta y_j ,
   \end{aligned}
   $$
   and the same holds for $U(P, Q, f)$ with $m_{i,j}$ replaced by $M_{i,j}$.
6. (Values against infima and suprema; the range of the Darboux sums) For every point $p$ of the $(i, j)$th subrectangle, $m_{i,j} \le f(p) \le M_{i,j}$. If real numbers $m$, $M$ satisfy $m \le f(p) \le M$ for every point $p$ of $I \times J$, then $m \le m_{i,j} \le M_{i,j} \le M$ for every pair $(i, j)$ and
   $$
   \begin{aligned}
   &m(b - a)(d - c) \\
   &\quad \le L(P, Q, f) \le U(P, Q, f) \\
   &\quad \le M(b - a)(d - c) .
   \end{aligned}
   $$
   In particular one may take $m = \inf f(I \times J)$, $M = \sup f(I \times J)$.
7. (Difference of the upper and lower sums)
   $$
   \begin{aligned}
   &U(P, Q, f) - L(P, Q, f) \\
   &= \sum_{i=1}^{n} \sum_{j=1}^{m} (M_{i,j} - m_{i,j})\,\Delta x_i \Delta y_j ,
   \end{aligned}
   $$
   and this number is at least $0$.
8. (Writing with one-variable Darboux sums) For each $j$ with $1 \le j \le m$ define functions $\varphi_j, \Phi_j : [a, b] \to \mathbb{R}$ by
   $$
   \begin{gathered}
   \varphi_j(x) = \inf f\bigl(\{x\} \times [y_{j-1}, y_j]\bigr), \\
   \Phi_j(x) = \sup f\bigl(\{x\} \times [y_{j-1}, y_j]\bigr),
   \end{gathered}
   $$
   and for each $i$ with $1 \le i \le n$ define functions $\psi_i, \Psi_i : [c, d] \to \mathbb{R}$ by
   $$
   \begin{gathered}
   \psi_i(y) = \inf f\bigl([x_{i-1}, x_i] \times \{y\}\bigr), \\
   \Psi_i(y) = \sup f\bigl([x_{i-1}, x_i] \times \{y\}\bigr).
   \end{gathered}
   $$
   The functions $\varphi_j$, $\Phi_j$ are determined by $Q$ and $j$ and do not depend on $P$, and $\psi_i$, $\Psi_i$ are determined by $P$ and $i$ and do not depend on $Q$. These functions are bounded, and for every pair $(i, j)$, $m_{i,j}$ equals $\inf \varphi_j([x_{i-1}, x_i])$ over the $i$th subinterval of $P$ and also $\inf \psi_i([y_{j-1}, y_j])$ over the $j$th subinterval of $Q$, while $M_{i,j}$ equals $\sup \Phi_j([x_{i-1}, x_i])$ and also $\sup \Psi_i([y_{j-1}, y_j])$. Therefore
   $$
   \begin{aligned}
   L(P, Q, f) &= \sum_{j=1}^{m} L(P, \varphi_j)\,\Delta y_j \\
   &= \sum_{i=1}^{n} L(Q, \psi_i)\,\Delta x_i, \\
   U(P, Q, f) &= \sum_{j=1}^{m} U(P, \Phi_j)\,\Delta y_j \\
   &= \sum_{i=1}^{n} U(Q, \Psi_i)\,\Delta x_i .
   \end{aligned}
   $$
   Here $L(P, \varphi_j)$, $U(P, \Phi_j)$ are one-dimensional Darboux sums for the partition $P$ of $[a, b]$, and $L(Q, \psi_i)$, $U(Q, \Psi_i)$ are those for the partition $Q$ of $[c, d]$.
9. (Constant functions and the simplest partition) If $f$ is the constant function with value $k$, then $m_{i,j} = M_{i,j} = k$ for every pair and $L(P, Q, f) = U(P, Q, f) = k(b - a)(d - c)$. For the partition $(\{a, b\}, \{c, d\})$, $L(\{a, b\}, \{c, d\}, f) = \inf f(I \times J) \cdot (b - a)(d - c)$ and $U(\{a, b\}, \{c, d\}, f) = \sup f(I \times J) \cdot (b - a)(d - c)$.
10. (Functions on a segment through a point) If $x \in I$, the function $u : J \to \mathbb{R}$ whose value at $y$ is $f(x, y)$ is bounded, and the numbers $m_j(u)$, $M_j(u)$ of the entry on Darboux sums for the $j$th subinterval of $Q$ satisfy $m_j(u) = \varphi_j(x)$, $M_j(u) = \Phi_j(x)$ for $1 \le j \le m$. Therefore
   $$
   \begin{gathered}
   \sum_{j=1}^{m} \varphi_j(x)\,\Delta y_j = L(Q, u), \\
   \sum_{j=1}^{m} \Phi_j(x)\,\Delta y_j = U(Q, u) .
   \end{gathered}
   $$
   In the same way, if $y \in J$, the function $w : I \to \mathbb{R}$ whose value at $x$ is $f(x, y)$ is bounded, $m_i(w) = \psi_i(y)$ and $M_i(w) = \Psi_i(y)$ for $1 \le i \le n$, and $\sum_{i=1}^{n} \psi_i(y)\,\Delta x_i = L(P, w)$, $\sum_{i=1}^{n} \Psi_i(y)\,\Delta x_i = U(P, w)$. Here $u$, $w$ are names used only in this item.
:::

## 직관

1차원의 다르부 합은 작은 구간마다 바닥 높이와 천장 높이로 직사각형 기둥을 세워 넓이를 어림했습니다. 직사각형 위의 함수에서는 작은 직사각형마다 밑면이 그 작은 직사각형인 상자를 세웁니다. 높이를 그 위에서 $f$의 값이 내려가는 바닥 $m_{i,j}$로 잡은 상자들의 부피를 더한 것이 하합이고, 천장 $M_{i,j}$로 잡은 것이 상합입니다. $f$의 값이 $0$ 이상이면 그래프 아래의 부피는 두 합 사이에 끼어 있을 것입니다.

(4)의 반복 하한은 "작은 직사각형 전체에서 바닥을 찾는 일"을 "세로 선분마다 바닥을 찾고, 그 바닥들의 바닥을 찾는 일"로 바꾸어도 같다는 말입니다. 산맥의 가장 낮은 곳을 찾을 때 남북 방향의 선마다 그 위의 가장 낮은 곳을 적어 두고 그 가운데 가장 낮은 곳을 고르는 것과 같습니다. 비유와 맞는 곳은 "모든 점이 어느 한 세로 선분 위에 있다"는 것이 $A \times B$의 모든 점 $(x, y)$가 $\{x\} \times B$에 든다는 것에 해당한다는 점입니다. 바닥을 찾고 그 가운데 천장을 찾는 것처럼 하한과 상한을 섞으면 같은 값이 나오지 않을 수 있습니다(아래 반례).

(8)은 이 반복을 분할 위에서 쓴 것입니다. $j$번째 가로 띠 $[a, b] \times [y_{j-1}, y_j]$에서 세로 선분마다의 바닥 $\varphi_j(x)$는 $x$만의 함수이고, 그 함수의 1차원 하합 $L(P, \varphi_j)$에 띠의 폭 $\Delta y_j$를 곱해 띠마다 더하면 2차원 하합이 됩니다. $\varphi_j$가 $P$에 따라 달라지지 않으므로, 가로 방향의 분할 $P$만 세분할 때는 1차원의 사실을 그대로 쓸 수 있습니다.

## 증명

:::idea
값의 집합의 하한·상한에 관한 (1)–(3)은 집합의 하한·상한의 정의와 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 사실로 보인다. (4)는 $A \times B$의 점이 모두 어느 $\{x\} \times B$에 든다는 것에서, 두 하한이 서로의 하계라는 것을 보인다. (5)–(9)는 이중 합의 성질과 (1), (4)를 작은 직사각형에 쓴 것이다.
:::

:::hint
(4)에서 $t = \inf f(A \times B)$와 $s = \inf \varphi(A)$를 두자. $t$는 모든 $\varphi(x)$ 이하이므로 $t \le s$이다. 거꾸로 $(x, y) \in A \times B$이면 $s \le \varphi(x) \le f(x, y)$이다.
:::

:::hint
(8): $j$를 고정하고 (4)를 $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 쓰면, (4)의 $\varphi$는 $\varphi_j$를 $[x_{i-1}, x_i]$로 제한한 것과 값이 같다.
:::

:::proof
"순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다. "합 ($n$)", "선형 ($n$)", "이중 ($n$)", "직사각형 분할 ($n$)"은 각각 [[finite-sum-of-reals]], [[linearity-and-order-of-finite-sums]], [[finite-double-sum-of-reals]], [[partition-of-a-rectangle]]의 번호이다. 선형 (8)에 의해 범위에서만 정해진 항의 합에도 합 (4)와 선형 (1)–(7)을 쓴다. 하한과 상한의 정의는 [[upper-bound-and-supremum]]의 것이다: $\inf E$는 $E$의 하계이고 $E$의 모든 하계 이상이며, $\sup E$는 $E$의 상계이고 $E$의 모든 상계 이하이다.

**1의 증명.** (i): $f$가 유계이므로 $f(I \times J)$의 상계 $\beta_1$과 하계 $\beta_2$가 있다. $D \subseteq I \times J$이므로 $f(D) \subseteq f(I \times J)$이고, $\beta_1$, $\beta_2$는 $f(D)$의 상계와 하계이다. $D$의 원소 $p$가 있으므로 $f(p) \in f(D)$이고 $f(D)$는 공집합이 아니다. [[least-upper-bound-property]]의 (U)에 의해 $\sup f(D)$가 있고, [[infimum-exists]]의 (4)에 의해 $\inf f(D)$가 있다. $p \in D$이면 $f(p) \in f(D)$이므로 하계와 상계의 정의에 의해 $\inf f(D) \le f(p) \le \sup f(D)$이다.

(ii): $c$는 $f(D)$의 하계이므로 하한의 정의에 의해 $c \le \inf f(D)$이고, $C$는 상계이므로 $\sup f(D) \le C$이다.

(iii): $A \subseteq D$이므로 $f(A) \subseteq f(D)$이고 $f(A)$는 공집합이 아니다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (4)를 $f(A) \subseteq f(D)$에 쓰면 $\sup f(A) \le \sup f(D)$이고 $\inf f(D) \le \inf f(A)$이다. 가운데 부등식은 $A$의 원소 $p$에서 (i)을 $A$에 쓴 $\inf f(A) \le f(p) \le \sup f(A)$와 순서 (1)의 (v)에서 나온다.

(iv): $h(I \times J)$가 유계이면 상계 $\beta_1$과 하계 $\beta_2$가 있다. $\beta = \max\{|\beta_1|, |\beta_2|\}$로 두면, $I \times J$의 점 $p$에서 [[absolute-value]]의 (6), (10)과 순서 (1)의 (v)에 의해 $h(p) \le \beta_1 \le |\beta_1| \le \beta$이고, 같은 (6)과 순서 (3)의 (iii)에 의해 $-\beta \le -|\beta_2| \le \beta_2 \le h(p)$이다. [[absolute-value]]의 (7)에 의해 $|h(p)| \le \beta$이다. 거꾸로 모든 점에서 $|h(p)| \le \beta$이면 같은 (7)에 의해 $-\beta \le h(p) \le \beta$이므로 $\beta$와 $-\beta$가 $h(I \times J)$의 상계와 하계이다.

**2의 증명.** 유계: (1)의 (iv)에 의해 모든 점 $p$에서 $|f(p)| \le \beta$이고 $|g(p)| \le \gamma$인 실수 $\beta$, $\gamma$가 있다. [[triangle-inequality]]의 (1)과 (3), 순서 (2)의 (iii)에 의해 $|f(p) + g(p)| \le |f(p)| + |g(p)| \le \beta + \gamma$이고 $|f(p) - g(p)| \le |f(p)| + |g(p)| \le \beta + \gamma$이며, [[absolute-value]]의 (4), (2)와 순서 (4)의 (iii)에 의해 $|k\,f(p)| = |k|\,|f(p)| \le |k|\,\beta$이다. (1)의 (iv)에 의해 $f + g$, $f - g$, $kf$는 유계이다.

(i): $D$의 점 $p$에서 (1)의 (i)과 순서 (2)의 (iii)에 의해 $(f + g)(p) = f(p) + g(p) \le \sup f(D) + \sup g(D)$이므로, (1)의 (ii)에 의해 $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$이다. 같은 방식으로 $\inf f(D) + \inf g(D) \le f(p) + g(p)$에서 둘째 부등식이 나온다.

(ii): 실수 $t$에 대하여, $t \in (kf)(D)$인 것은 정확히 $t = k\,f(p)$인 $p \in D$가 있을 때이고, 이것은 정확히 $t = ku$인 $u \in f(D)$가 있을 때, 곧 $t \in k\,f(D)$일 때이다. 따라서 $(kf)(D) = k\,f(D)$이다. $f(D)$는 공집합이 아니고 유계이므로, $0 < k$와 $k < 0$의 경우는 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)와 (3)을 $A = f(D)$에 쓴 것이다. $k = 0$이면 (K9)에 의해 $D$의 모든 점에서 $0 \cdot f(p) = 0$이고 $D$가 공집합이 아니므로 $(kf)(D) = \{0\}$이다. $0$은 $\{0\}$의 원소이고 상계이자 하계이므로 [[upper-bound-and-supremum]]의 (2)에 의해 $\sup \{0\} = \inf \{0\} = 0$이다.

(iii): $D$의 점 $p$에서 $\inf f(D) \le f(p) \le g(p)$이므로 (1)의 (ii)에 의해 $\inf f(D) \le \inf g(D)$이다. 또 $f(p) \le g(p) \le \sup g(D)$이므로 같은 (ii)에 의해 $\sup f(D) \le \sup g(D)$이다.

**3의 증명.** $s = \sup f(D)$, $t = \inf f(D)$로 둔다.

(i)에서 (iii): $p$, $q$가 $D$의 점이면 (1)의 (i)에 의해 $f(p) \le s$이고 $t \le f(q)$이며, 순서 (3)의 (iii)에 의해 $-f(q) \le -t$이다. 순서 (2)의 (iii)과 (1)의 (v)에 의해 $f(p) - f(q) \le s - t \le r$이다. $p$와 $q$를 바꾸면 $f(q) - f(p) \le r$이고, 순서 (3)의 (iii)과 (K12)의 (iv), (K9)에 의해 $-r \le -(f(q) - f(p)) = f(p) - f(q)$이다. [[absolute-value]]의 (7)에 의해 $|f(p) - f(q)| \le r$이다.

(iii)에서 (ii): [[absolute-value]]의 (6)에 의해 $f(p) - f(q) \le |f(p) - f(q)| \le r$이다.

(ii)에서 (i): $D$의 점 $q$를 하나 정하자. $D$의 모든 점 $p$에서 $f(p) - f(q) \le r$이므로 순서 (2)의 (ii)에 의해 $f(p) \le r + f(q)$이고, (1)의 (ii)에 의해 $s \le r + f(q)$, 곧 순서 (2)의 (ii)에 의해 $s - r \le f(q)$이다. 이것이 $D$의 모든 점 $q$에서 성립하므로 (1)의 (ii)에 의해 $s - r \le t$이고, 순서 (2)의 (ii)에 의해 $s - t \le r$이다.

"특히": $D$의 점 $p$에서 (1)의 (i)과 순서 (1)의 (v)에 의해 $t \le s$이고, 순서 (3)의 (i)에 의해 $0 \le s - t$이다.

**4의 증명.** $B$의 원소 $y'$이 있으므로, $x \in A$이면 $(x, y') \in \{x\} \times B$이고 $\{x\} \times B$는 공집합이 아니다. $\{x\} \times B$의 점 $(x, y)$는 $x \in A \subseteq I$, $y \in B \subseteq J$이므로 $A \times B$와 $I \times J$의 원소이다. $A \times \{y\}$도 같다. 그래서 (1)의 (i)에 의해 $\varphi(x)$, $\Phi(x)$, $\psi(y)$, $\Psi(y)$는 실수 하나씩으로 정해지고, [[real-valued-function]]의 (1)에 의해 $\varphi$, $\Phi$는 $A$ 위의, $\psi$, $\Psi$는 $B$ 위의 실함수이다. $A \times B$도 공집합이 아닌 $I \times J$의 부분집합이다.

부등식: (1)의 (iii)을 $D = A \times B$와 그 부분집합 $\{x\} \times B$에 쓰면 $\inf f(A \times B) \le \varphi(x) \le \Phi(x) \le \sup f(A \times B)$이고, $A \times \{y\}$에 쓰면 둘째 줄이다. 따라서 네 함수의 값의 집합은 모두 $\inf f(A \times B)$를 하계로, $\sup f(A \times B)$를 상계로 가지므로 유계이고, [[bounded-function]]의 (2)에 의해 네 함수는 유계이다. $A$, $B$가 공집합이 아니므로 [[bounded-function]]의 (3)에 의해 $\inf \varphi(A)$, $\sup \Phi(A)$, $\inf \psi(B)$, $\sup \Psi(B)$가 있다.

등식: $t = \inf f(A \times B)$, $s = \inf \varphi(A)$로 두자. 방금 보인 부등식에 의해 $t$는 $\varphi(A)$의 하계이므로 하한의 정의에 의해 $t \le s$이다. 거꾸로 $(x, y)$가 $A \times B$의 점이면 $x \in A$이고 $(x, y) \in \{x\} \times B$이므로, 하한의 정의와 (1)의 (i)에 의해 $s \le \varphi(x) \le f(x, y)$이다. 그래서 $s$는 $f(A \times B)$의 하계이고 $s \le t$이다. 순서 (1)의 (ii)에 의해 $t = s$이다. $\inf \psi(B)$에 대해서는 $(x, y) \in A \times \{y\}$를 써서 같은 논법을 쓰고, 상한에 대해서는 부등호를 모두 뒤집어 같은 논법을 쓴다: $\sup f(A \times B)$는 $\Phi(A)$의 상계이므로 $\sup \Phi(A) \le \sup f(A \times B)$이고, $(x, y) \in A \times B$이면 $f(x, y) \le \Phi(x) \le \sup \Phi(A)$이므로 $\sup f(A \times B) \le \sup \Phi(A)$이다.

**다르부 합이 정해진다는 것.** 직사각형 분할 (1)에 의해 $(i, j)$번째 작은 직사각형은 $I \times J$의 공집합이 아닌 부분집합이므로 (1)의 (i)에 의해 $m_{i,j}$, $M_{i,j}$가 있고, 넓이 $\Delta x_i \Delta y_j$와 함께 쌍 $(i, j)$마다 실수 $m_{i,j}\Delta x_i \Delta y_j$, $M_{i,j}\Delta x_i \Delta y_j$가 이미 정해진 대상으로 정해진다. 그래서 두 이중 합이 정해진다.

**5의 증명.** 쌍 $(i, j)$마다 (K1), (K2)에 의해 $m_{i,j}\Delta x_i \Delta y_j = (m_{i,j}\Delta y_j)\Delta x_i$이므로, 합 (4)를 안쪽 합과 바깥 합에 차례로 쓰면 $L(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} (m_{i,j}\Delta y_j)\Delta x_i$이다. 이중 (4)를 $t_{i,j} = m_{i,j}\Delta y_j$, $u_i = \Delta x_i$에 쓰면 이것은 첫째 꼴과 같다. 셋째 꼴은 이중 (1)이고, 이중 (4)의 둘째 식을 $t_{i,j} = m_{i,j}\Delta x_i$, $v_j = \Delta y_j$에 쓰고 같은 방식으로 항을 고치면 둘째 꼴이 셋째 꼴과 같다. $U$도 같다.

**6의 증명.** $(i, j)$번째 작은 직사각형을 $R_{i,j}$라 하자. $p \in R_{i,j}$이면 (1)의 (i)을 $D = R_{i,j}$에 써서 $m_{i,j} \le f(p) \le M_{i,j}$이다. 직사각형 분할 (1)에 의해 $R_{i,j}$는 점 $(x_{i-1}, y_{j-1})$을 가지므로 순서 (1)의 (v)에 의해 $m_{i,j} \le M_{i,j}$이다. $I \times J$의 모든 점에서 $m \le f(p) \le M$이면 (1)의 (ii)에 의해 $m \le m_{i,j}$이고 $M_{i,j} \le M$이다. 직사각형 분할 (1)에 의해 $0 < \Delta x_i \Delta y_j$이므로 순서 (4)의 (iii)에 의해 모든 쌍에서
$$
\begin{aligned}
m\,\Delta x_i \Delta y_j &\le m_{i,j}\,\Delta x_i \Delta y_j \\
&\le M_{i,j}\,\Delta x_i \Delta y_j \\
&\le M\,\Delta x_i \Delta y_j
\end{aligned}
$$
이다(항은 (K2)로 묶는다). 이중 (2)의 항별 비교에 의해 $\sum_{i=1}^{n} \sum_{j=1}^{m} m\,\Delta x_i \Delta y_j \le L(P, Q, f) \le U(P, Q, f) \le \sum_{i=1}^{n} \sum_{j=1}^{m} M\,\Delta x_i \Delta y_j$이다. 이중 (2)를 $c = m$, $s_{i,j} = \Delta x_i \Delta y_j$, $t_{i,j} = 0$에 쓰고 이중 (5)로 $\sum_{i=1}^{n} \sum_{j=1}^{m} 0 = 0$을 쓰면 (K4)에 의해 왼쪽 끝은 $m \sum_{i=1}^{n} \sum_{j=1}^{m} \Delta x_i \Delta y_j$이고, 직사각형 분할 (3)에 의해 $m(b - a)(d - c)$이다. 오른쪽 끝도 같다. "특히"는 (1)의 (i)을 $D = I \times J$에 쓴 것이다.

**7의 증명.** 이중 (2)의 차의 식에 의해 $U(P, Q, f) - L(P, Q, f) = \sum_{i=1}^{n} \sum_{j=1}^{m} (M_{i,j}\Delta x_i \Delta y_j - m_{i,j}\Delta x_i \Delta y_j)$이고, (K12)의 (i)과 (K9)에 의해 각 항은 $(M_{i,j} - m_{i,j})\Delta x_i \Delta y_j$이다(합 (4)). (6)과 순서 (3)의 (i)에 의해 $0 \le M_{i,j} - m_{i,j}$이고 $0 < \Delta x_i \Delta y_j$이므로 순서 (4)의 (iv)에 의해 각 항은 $0$ 이상이다. 이중 (5)에 의해 합도 $0$ 이상이다.

**8의 증명.** $j$를 고정한다. (4)를 $A = [a, b]$, $B = [y_{j-1}, y_j]$에 쓰면([[partition-of-an-interval]]의 (2)에 의해 $y_{j-1} \in B$이고 $B \subseteq J$이다) $\varphi_j$, $\Phi_j$는 $[a, b]$ 위의 유계인 실함수이다. 이 두 함수의 식에는 $Q$의 점 $y_{j-1}$, $y_j$와 $f$만 들어가므로 $P$에 따라 달라지지 않는다. 다음으로 $1 \le i \le n$인 $i$에서 (4)를 $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 쓰자. 그 (4)의 함수 $\varphi : [x_{i-1}, x_i] \to \mathbb{R}$는 $[x_{i-1}, x_i]$의 모든 $x$에서 $\varphi(x) = \varphi_j(x)$이므로 두 상 $\varphi([x_{i-1}, x_i])$와 $\varphi_j([x_{i-1}, x_i])$는 같은 집합이다. 따라서
$$
\begin{aligned}
m_{i,j} &= \inf f(A \times B) = \inf \varphi(A) \\
&= \inf \varphi_j([x_{i-1}, x_i])
\end{aligned}
$$
이고, 이것은 [[darboux-sums]]의 정의에서 $P$와 $\varphi_j$에 대한 $m_i(\varphi_j)$이다. 같은 방식으로 $M_{i,j} = \sup \Phi_j([x_{i-1}, x_i]) = M_i(\Phi_j)$이다. 합 (4)에 의해 $\sum_{i=1}^{n} m_{i,j}\Delta x_i = \sum_{i=1}^{n} m_i(\varphi_j)\Delta x_i = L(P, \varphi_j)$이고 $\sum_{i=1}^{n} M_{i,j}\Delta x_i = U(P, \Phi_j)$이다. 이것을 $j$마다 (5)의 둘째 꼴의 안쪽 합에 넣으면(합 (4)) $L(P, Q, f) = \sum_{j=1}^{m} L(P, \varphi_j)\Delta y_j$이고 $U$도 같다.

$\psi_i$, $\Psi_i$에 대해서는 $i$를 고정하고 (4)를 $A = [x_{i-1}, x_i]$와 $B = [c, d]$에 써서 유계를 얻고, $A = [x_{i-1}, x_i]$, $B = [y_{j-1}, y_j]$에 써서 $m_{i,j} = \inf \psi_i([y_{j-1}, y_j])$, $M_{i,j} = \sup \Psi_i([y_{j-1}, y_j])$를 얻는다. 이 두 수는 [[darboux-sums]]의 정의에서 $[c, d]$의 분할 $Q$의 $j$번째 작은 구간에 대한 $m_j(\psi_i)$, $M_j(\Psi_i)$이므로, $\sum_{j=1}^{m} m_{i,j}\Delta y_j = L(Q, \psi_i)$이고 $\sum_{j=1}^{m} M_{i,j}\Delta y_j = U(Q, \Psi_i)$이다. (5)의 첫째 꼴에 넣으면 나머지 두 식이 나온다.

**9의 증명.** $f$가 값이 $k$인 상수함수이면 모든 작은 직사각형 $R_{i,j}$에서 $f(R_{i,j}) = \{k\}$이고($R_{i,j}$는 공집합이 아니다), [[upper-bound-and-supremum]]의 (2)에 의해 $m_{i,j} = M_{i,j} = k$이다. (6)을 $m = M = k$에 쓰면 $k(b - a)(d - c) \le L(P, Q, f) \le U(P, Q, f) \le k(b - a)(d - c)$이므로 순서 (1)의 (ii)에 의해 셋이 같다. 분할 $(\{a, b\}, \{c, d\})$는 직사각형 분할 (4)에 의해 $n = m = 1$이고 유일한 작은 직사각형이 $I \times J$, 넓이가 $(b - a)(d - c)$이다. 합 (2)를 안쪽 합과 바깥 합에 쓰면 $L(\{a, b\}, \{c, d\}, f) = m_{1,1}(b - a)(d - c) = \inf f(I \times J) \cdot (b - a)(d - c)$이고 $U$도 같다.

**10의 증명.** $x \in I$로 두자. $u$는 [[real-valued-function]]의 (1)로 정한 $J$ 위의 실함수이다. (1)의 (iv)에 의해 모든 점에서 $|f(p)| \le \beta$인 실수 $\beta$가 있고, $y \in J$이면 $(x, y) \in I \times J$이므로 $|u(y)| = |f(x, y)| \le \beta$이다. [[bounded-function]]의 정의에 의해 $u$는 유계이다. $1 \le j \le m$이면, 실수 $t$에 대하여 $t \in u([y_{j-1}, y_j])$인 것은 정확히 $t = f(x, y)$인 $y \in [y_{j-1}, y_j]$가 있을 때이고, 이것은 정확히 $t \in f(\{x\} \times [y_{j-1}, y_j])$일 때이다. 두 집합이 같으므로 그 하한과 상한도 같고, [[darboux-sums]]의 정의에 의해 $m_j(u) = \inf u([y_{j-1}, y_j]) = \varphi_j(x)$, $M_j(u) = \Phi_j(x)$이다. 합 (4)에 의해 $\sum_{j=1}^{m} \varphi_j(x)\Delta y_j = \sum_{j=1}^{m} m_j(u)\Delta y_j = L(Q, u)$이고 $U$도 같다. $y \in J$와 $w$에 대해서는 두 좌표의 자리를 바꾸어 같은 논법을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[한 변수씩 내려가는 함수의 다르부 합]
$I = [0, 2]$, $J = [0, 1]$ 위의 $f(x, y) = x - y$와 분할 $(\{0, 1, 2\}, \{0, 1\})$을 봅니다. 작은 직사각형은 $[0, 1] \times [0, 1]$과 $[1, 2] \times [0, 1]$이고 넓이는 둘 다 $1$입니다. 첫째 작은 직사각형의 점에서는 $0 \le x$이고 $y \le 1$이므로 $-1 \le x - y$이고, $x \le 1$이고 $0 \le y$이므로 $x - y \le 1$입니다. 두 값 $-1 = f(0, 1)$과 $1 = f(1, 0)$이 실제로 나오므로 이것이 최솟값과 최댓값이고([[upper-bound-and-supremum]]의 (2)) $m_{1,1} = -1$, $M_{1,1} = 1$입니다. 같은 방식으로 둘째 작은 직사각형에서 $m_{2,1} = f(1, 1) = 0$, $M_{2,1} = f(2, 0) = 2$입니다. 따라서
$$
\begin{gathered}
L = (-1) \cdot 1 + 0 \cdot 1 = -1, \\
U = 1 \cdot 1 + 2 \cdot 1 = 3
\end{gathered}
$$
입니다. $I \times J$에서 $-1 \le f \le 2$이므로 (6)대로 $-1 \cdot 2 \le -1 \le 3 \le 2 \cdot 2$입니다.

(8)로 보면 $\varphi_1(x) = \inf\{x - y : 0 \le y \le 1\} = x - 1$이고, 이 함수의 1차원 하합은 $L(\{0, 1, 2\}, \varphi_1) = (-1) \cdot 1 + 0 \cdot 1 = -1$입니다. $\Delta y_1 = 1$을 곱한 $-1$이 $L$과 같습니다.
:::

:::counterexample[하한과 상한을 섞은 반복]
(4)는 하한을 두 번, 또는 상한을 두 번 잡는 반복에 대한 진술입니다. 하한과 상한을 섞으면 순서에 따라 값이 달라질 수 있습니다. $[0, 1] \times [0, 1]$ 위에서 $x = y$이면 $f(x, y) = 1$, 아니면 $f(x, y) = 0$인 함수를 봅니다.

- 세로 선분 $\{x\} \times [0, 1]$에는 점 $(x, x)$가 있으므로 그 위의 상한은 $1$입니다. 이 상한들의 하한은 $1$입니다.
- 가로 선분 $[0, 1] \times \{y\}$에는 $x \ne y$인 점, 예컨대 $y < 1$이면 $(1, y)$, $y = 1$이면 $(0, 1)$이 있으므로 그 위의 하한은 $0$입니다. 이 하한들의 상한은 $0$입니다.

"세로 선분마다 상한을 잡고 하한을 잡은 것"은 $1$이고 "가로 선분마다 하한을 잡고 상한을 잡은 것"은 $0$입니다. 한편 (4)대로 $\inf f([0, 1] \times [0, 1]) = 0$이고 $\sup f([0, 1] \times [0, 1]) = 1$입니다.
:::

## 확인 질문

:::check[$[0, 2] \times [0, 1]$ 위의 $f(x, y) = x$와 분할 $(\{0, 1, 2\}, \{0, 1/2, 1\})$에서 $U(P, Q, f) - L(P, Q, f)$는?]
$2$입니다. 작은 직사각형은 $2 \cdot 2 = 4$개이고, 어느 것이든 $x$가 길이 $1$인 작은 구간 $[x_{i-1}, x_i]$를 지나므로 $M_{i,j} - m_{i,j} = x_i - x_{i-1} = 1$입니다. 넓이는 모두 $1 \cdot (1/2) = 1/2$이므로 (7)에 의해 차는 $4 \cdot 1 \cdot (1/2) = 2$입니다.
:::

:::check[$[0, 1] \times [0, 1]$ 위의 $f(x, y) = x + y$와 $Q = \{0, 1\}$에서 (8)의 $\varphi_1$은 어떤 함수인가?]
$x$에서의 값이 $x$인 함수 $[0, 1] \to \mathbb{R}$입니다. $x$를 고정하면 $0 \le y \le 1$에서 $x + y$의 값은 $x$ 이상이고 $y = 0$에서 $x$가 나오므로, $f(\{x\} \times [0, 1])$의 최솟값이자 하한이 $x$입니다. 같은 방식으로 $\Phi_1(x) = x + 1$입니다.
:::
