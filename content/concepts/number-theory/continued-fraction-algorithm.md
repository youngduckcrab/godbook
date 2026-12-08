---
title: 실수의 연분수 전개
title_en: Continued Fraction Expansion of a Real Number
aliases: [연분수 전개, 연분수 전개 알고리즘, 연분수 절차, 전개 과정의 값, 멈춤 번호, continued fraction algorithm, continued fraction expansion, continued fraction procedure]
kind: definition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 실수 x 에서 ξ₀ = x 로 시작해 ξₙ 이 정수가 아니면 ξₙ₊₁ = 1/(ξₙ − ⌊ξₙ⌋), 정수이면 ξₙ₊₁ = ξₙ 으로 전개 과정의 값을 재귀로 정하고, aₙ = ⌊ξₙ⌋ 을 전개의 항으로 둔다. ξₙ 이 처음 정수가 되는 번호에서 멈추면 그때까지의 항이 x 의 끝항이 1 이 아닌 유한 단순 연분수 표현이고, 멈추지 않으면 항 전체가 무한 단순 연분수이다. 어느 경우든 x = [a₀; a₁, …, aₙ₋₁, ξₙ] 이고, ξₖ 의 전개는 전개의 꼬리이며, 정수를 더하면 첫 항에만 더해진다.
requires: [function, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, rational-and-irrational-numbers, division-theorem, euclidean-algorithm, floor-function, finite-continued-fraction, continued-fraction-convergents, rationals-as-finite-continued-fractions, infinite-continued-fraction, continued-fraction-tail]
sources:
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, 5.3.1 소절 The Continued Fraction Procedure 와 Example 5.3.1, Example 5.3.2 (pp.101–102); 5.3.1 소절, Example 5.3.4 (p.103); 5.3.2 소절 Convergence of Infinite Continued Fractions, Lemma 5.3.5 (p.104); 5.5절 Quadratic Irrationals 첫머리 (p.111); 5.8절 Exercises, 5.4 (p.121)
    checked: original
    note: "5.3.1 소절(pp.101–102)은 x = a_0 + t_0(a_0 ∈ ℤ, 0 ≤ t_0 < 1)으로 쓰고 a_0 을 x 의 floor 라 부르며, t_n ≠ 0 인 동안 1/t_n = a_{n+1} + t_{n+1}(a_{n+1} ∈ ℕ, 0 ≤ t_{n+1} < 1)으로 써 나가는 것을 continued fraction process 라 부른다. 이 항목의 ξ_n 은 a_n + t_n 이고 ξ_{n+1} 은 1/t_n 이며, t_n = 0 인 것이 ξ_n 이 정수인 것이다. a_{n+1} 이 자연수라는 것은 이 항목의 (1)의 (ii)에서 0 < t_n < 1 이어서 1/t_n > 1 인 것으로 보인다. 출처는 절차를 '계속 써 나간다'로 적고, 이 항목은 ξ_n 이 정수인 뒤에도 값이 정해지는 함수 g 로 재귀 정리를 써서 열을 정한 뒤 멈춤 번호를 정렬 원리로 정한다. Example 5.3.1(p.102)은 8/3 에서 a_0 = 2, t_0 = 2/3, a_1 = 1, t_1 = 1/2, a_2 = 2, t_2 = 0 으로 [2, 1, 2] 를 얻으며, 예 '$-\\tfrac{13}{9}$의 연분수 전개' 와 같은 발상이다. Example 5.3.2(p.102)는 (1 + √5)/2 에서 1/t_0 = (1 + √5)/2 가 되어 t_1 = t_0 이므로 모든 항이 1 임을 얻으며, 예 '$\\sqrt{11}$의 연분수 전개' 는 전개 과정의 값이 되풀이되는 것을 보는 같은 발상이다. Lemma 5.3.5(p.104)는 x = [a0, a1, …, an + tn] 이고 t_n ≠ 0 이면 x = [a0, a1, …, an, 1/tn] 이라고 진술하고 n 에 대한 귀납으로 증명하며, 이 항목의 (3)이 같은 내용이다(ξ_n = a_n + t_n). Example 5.3.4(p.103)는 e 와 π 에 절차를 써서 2 를 빼고 뒤집어 1/0.718… = 1.3922… 을 얻는 식으로 항을 차례로 구한다. 5.5절 첫머리(p.111)는 √389 의 연분수 [19, 1, 2, 1, 1, 1, 1, 2, 1, 38, …] 를 적고 같은 마디가 되풀이되는지 묻고, 연습문제 5.4(p.121)는 (1 + √13)/2 의 무한 연분수를 구하라고 하며, 둘 다 예 '$\\sqrt{11}$의 연분수 전개' 와 같은 종류이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 连分数表示的求法 소절, continued-fraction.md:74–96; 纯循环连分数 소절, 1641–1703"
    checked: original
    note: "76–86행은 余项 r_k 가 정수가 아니면 r_k = a_k + 1/r_{k+1} 이고 r_{k+1} > 1 이므로 r_0 = x 에서 시작해 a_k = ⌊r_k⌋, r_{k+1} = 1/(r_k − a_k) 로 재귀적으로 계산할 수 있다고 적으며 이 r_k 가 이 항목의 ξ_k 에 해당하고, 88행은 이 과정이 낳는 열 {a_k} 가 어떤 余项 r_k 가 정수가 될 때까지 하나로 정해지며 정수가 되면 과정을 멈추고 표준 표현이나 비표준 표현을 내면 된다고 적는다. 이 항목의 정의와 (4)가 같은 절차이고, 출처의 표준 표현(末项不为一)이 이 항목의 끝항이 1 이 아닌 표현이다. 90–96행은 x = p/q 이면 余项 r_k(이 항목의 ξ_k)가 유리수 p_k/q_k 이고(여기서 p_k, q_k 는 r_k 의 분자와 분모이다) r_{k+1} = q_k/(p_k mod q_k) 이어서 계산이 p, q 의 유클리드 호제법이라고 적는다. 1643–1650행의 推论은 √r 이 무리수이면 √r 의 연분수가 ⌊√r⌋ 뒤에 a_1, …, a_ℓ, 2⌊√r⌋ 이 되풀이되는 꼴이라고 적으며, 예 '$\\sqrt{11}$의 연분수 전개' 의 3, 3, 6, 3, 6, … 이 ℓ = 1 인 이 꼴이다. 1679–1703행의 예는 √74 에서 정수 부분을 떼고 뒤집기를 되풀이해 [8, 1, 1, 1, 1, 16, …](1, 1, 1, 1, 16 이 되풀이된다)을 얻고 余项이 되풀이되는 것을 보이며, 같은 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 실수 $r$에 대하여 "$r \in \mathbb{Z}$"는 $r$가 정수라는 뜻이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, 끝항이 $1$이 아닌 표현은 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 것이며, 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고 $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

**정의.** 함수 $g : \mathbb{R} \to \mathbb{R}$를
$$
g(r) =
\begin{cases}
\dfrac{1}{r - \lfloor r \rfloor} & (r \notin \mathbb{Z}), \\[2mm]
r & (r \in \mathbb{Z})
\end{cases}
$$
로 정한다([[floor-function|바닥 함수]]의 (5)에 의해 $r \notin \mathbb{Z}$이면 $r - \lfloor r \rfloor \ne 0$이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 이것은 함수이다). 실수 $x$에 대하여, $(j, s) \in \mathbb{N} \times \mathbb{R}$에서의 값이 $g(s)$인 함수에 재귀 정리를 쓰면 $\rho(1) = x$이고 모든 자연수 $j$에서 $\rho(j+1) = g(\rho(j))$인 함수 $\rho : \mathbb{N} \to \mathbb{R}$가 정확히 하나 있다. $0$ 이상인 정수 $n$에 대하여
$$
\xi_n = \rho(n+1), \quad a_n = \lfloor \xi_n \rfloor
$$
로 두고, $\xi_n$을 $x$의 **전개 과정의 $n$번째 값**, $a_n$을 $x$의 연분수 전개의 **$n$번째 항**이라 한다. 곧 $\xi_0 = x$이고 모든 $n \ge 0$에서 $\xi_{n+1} = g(\xi_n)$이다.

정수의 집합 $\{n \in \mathbb{Z} : n \ge 0,\ \xi_n \in \mathbb{Z}\}$가 공집합이 아니면, 이 집합은 $0$을 하계로 가지므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $N$을 갖는다. 이때 $x$의 전개가 **$N$에서 멈춘다**고 하고 $N$을 **멈춤 번호**라 하며, 유한 열 $a_0, a_1, \dots, a_N$을 $x$의 **연분수 전개**(continued fraction expansion)라 한다. 이 집합이 공집합이면 $x$의 전개가 **멈추지 않는다**고 하고, $n$에서의 값이 $a_n$인 함수 $\mathbb{Z}_{\ge 0} \to \mathbb{R}$, 곧 무한한 열 $a_0, a_1, a_2, \dots$를 $x$의 **연분수 전개**라 한다.

완전몫은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]에서 무한 단순 연분수에 대해 정한 것 하나뿐이다. $\xi_n$은 실수 $x$에서 정한 것이고, 이 단원의 다음 항목에서 $x$의 전개가 멈추지 않으면 $\xi_n$이 그 전개의 $n$번째 완전몫 $r_n$과 같음을 보인다.

다음이 성립한다. 아래에서 $x$는 실수이고 $\xi_n$, $a_n$은 위의 것이다.

1. (항과 전개 과정의 값) $0$ 이상인 모든 $n$에서 다음이 성립한다.
   - (i) $a_n$은 정수이고 $a_n \le \xi_n < a_n + 1$이다. 특히 $a_0 = \lfloor x \rfloor$이다.
   - (ii) $\xi_n \notin \mathbb{Z}$이면 $0 < \xi_n - a_n < 1$이고, $\xi_{n+1} = \dfrac{1}{\xi_n - a_n} > 1$이며, $\xi_n = a_n + \dfrac{1}{\xi_{n+1}}$이고, $a_{n+1}$은 자연수이다.
   - (iii) $\xi_n \in \mathbb{Z}$이면 $a_n = \xi_n$이고 $\xi_{n+1} = \xi_n$이다.
2. (멈춤 번호)
   - (i) $x$의 전개가 $N$에서 멈추면, $0 \le n < N$에서 $\xi_n \notin \mathbb{Z}$이고, $1 \le n \le N$에서 $\xi_n > 1$이고 $a_n$은 자연수이며, $a_N = \xi_N$이다. $N \ge 1$이면 $a_N \ge 2$이다. $n \ge N$이면 $\xi_n = \xi_N$이고 $a_n = a_N$이다.
   - (ii) $x$의 전개가 멈추지 않으면, $0$ 이상인 모든 $n$에서 $\xi_n \notin \mathbb{Z}$이고, $n \ge 1$에서 $\xi_n > 1$이고 $a_n$은 자연수이다.
3. (앞부분과 전개 과정의 값) $n$이 자연수이고, $x$의 전개가 $N$에서 멈추면 $n \le N$이라 하자. 그러면 $a_0, \dots, a_{n-1}, \xi_n$은 항이 $n + 1$개인 유한 연분수이고
   $$
   x = [a_0; a_1, \dots, a_{n-1}, \xi_n]
   $$
   이다.
4. (멈추는 전개) $x$의 전개가 $N$에서 멈추면 $a_0, \dots, a_N$은 유한 단순 연분수이고 $[a_0; a_1, \dots, a_N] = x$이다. 따라서 $x$는 [[rational-and-irrational-numbers|유리수]]이고, $a_0, \dots, a_N$은 $x$의 끝항이 $1$이 아닌 유한 단순 연분수 표현이다.
5. (멈추지 않는 전개) $x$의 전개가 멈추지 않으면 $a_0, a_1, a_2, \dots$는 무한 단순 연분수이고, 모든 자연수 $n$에서 $x = [a_0; a_1, \dots, a_{n-1}, \xi_n]$이다.
6. (전개 과정의 값의 전개) $k$를 $0$ 이상인 정수라 하고, $x$의 전개가 $N$에서 멈추면 $k \le N$이라 하자. 그러면 $0$ 이상인 모든 $n$에서 $\xi_k$의 전개 과정의 $n$번째 값은 $\xi_{k+n}$이고 $\xi_k$의 연분수 전개의 $n$번째 항은 $a_{k+n}$이다. $x$의 전개가 $N$에서 멈추면 $\xi_k$의 전개는 $N - k$에서 멈추고, $x$의 전개가 멈추지 않으면 $\xi_k$의 전개도 멈추지 않는다.
7. (정수를 더하기) $m$을 정수라 하자. $x + m$의 전개 과정의 $0$번째 값은 $x + m$이고, $x \notin \mathbb{Z}$이면 모든 자연수 $n$에서 $x + m$의 전개 과정의 $n$번째 값은 $\xi_n$이다. $x + m$의 연분수 전개는, $x$의 전개가 $N$에서 멈추면 $N$에서 멈추는 $a_0 + m, a_1, \dots, a_N$이고, 멈추지 않으면 $a_0 + m, a_1, a_2, \dots$이다.
:::

:::english
Arithmetic and order of real numbers are as in the corresponding entries, $\lfloor x \rfloor$ is the floor, and "$r \in \mathbb{Z}$" means that the real number $r$ is an integer. Finite continued fractions and finite simple continued fractions, the representation whose last term is not $1$, and infinite simple continued fractions with their values are as in the entries on finite continued fractions, on rationals and finite simple continued fractions, and on infinite simple continued fractions. $\mathbb{N}$ is the set of positive integers and $\mathbb{Z}_{\ge 0}$ the set of integers $\ge 0$.

**Definition.** Define $g : \mathbb{R} \to \mathbb{R}$ by $g(r) = 1/(r - \lfloor r \rfloor)$ if $r \notin \mathbb{Z}$ and $g(r) = r$ if $r \in \mathbb{Z}$. For a real number $x$, the recursion theorem gives exactly one $\rho : \mathbb{N} \to \mathbb{R}$ with $\rho(1) = x$ and $\rho(j+1) = g(\rho(j))$. For integers $n \ge 0$ put $\xi_n = \rho(n+1)$ and $a_n = \lfloor \xi_n \rfloor$; $\xi_n$ is the **$n$th value of the expansion process** of $x$ and $a_n$ the **$n$th term** of the continued fraction expansion of $x$. Thus $\xi_0 = x$ and $\xi_{n+1} = g(\xi_n)$.

If the set $\{n \in \mathbb{Z} : n \ge 0,\ \xi_n \in \mathbb{Z}\}$ is nonempty, its least element $N$ (well-ordering principle) is the **stopping index**; the expansion of $x$ **stops at $N$**, and the finite sequence $a_0, \dots, a_N$ is the **continued fraction expansion** of $x$. If the set is empty, the expansion **does not stop**, and the infinite sequence $a_0, a_1, a_2, \dots$ is the continued fraction expansion of $x$.

Complete quotients are only those defined in the entry on tails and complete quotients for an infinite simple continued fraction. The $\xi_n$ are defined from a real number $x$; the next entry of this unit shows that, when the expansion of $x$ does not stop, $\xi_n$ equals the $n$th complete quotient $r_n$ of that expansion.

1. (Terms and values of the process) For every $n \ge 0$: (i) $a_n$ is an integer, $a_n \le \xi_n < a_n + 1$, and $a_0 = \lfloor x \rfloor$; (ii) if $\xi_n \notin \mathbb{Z}$, then $0 < \xi_n - a_n < 1$, $\xi_{n+1} = 1/(\xi_n - a_n) > 1$, $\xi_n = a_n + 1/\xi_{n+1}$, and $a_{n+1}$ is a natural number; (iii) if $\xi_n \in \mathbb{Z}$, then $a_n = \xi_n$ and $\xi_{n+1} = \xi_n$.
2. (Stopping index) (i) If the expansion stops at $N$, then $\xi_n \notin \mathbb{Z}$ for $0 \le n < N$, $\xi_n > 1$ and $a_n \in \mathbb{N}$ for $1 \le n \le N$, and $a_N = \xi_N$; $a_N \ge 2$ if $N \ge 1$; and $\xi_n = \xi_N$, $a_n = a_N$ for $n \ge N$. (ii) If it does not stop, then $\xi_n \notin \mathbb{Z}$ for all $n \ge 0$, and $\xi_n > 1$, $a_n \in \mathbb{N}$ for $n \ge 1$.
3. (Initial terms and a value of the process) Let $n$ be a natural number, with $n \le N$ if the expansion stops at $N$. Then $a_0, \dots, a_{n-1}, \xi_n$ is a finite continued fraction with $n + 1$ terms and $x = [a_0; a_1, \dots, a_{n-1}, \xi_n]$.
4. (Expansions that stop) If the expansion stops at $N$, then $a_0, \dots, a_N$ is a finite simple continued fraction with value $x$. Hence $x$ is rational and $a_0, \dots, a_N$ is its finite simple continued fraction representation whose last term is not $1$.
5. (Expansions that do not stop) If the expansion does not stop, then $a_0, a_1, a_2, \dots$ is an infinite simple continued fraction and $x = [a_0; a_1, \dots, a_{n-1}, \xi_n]$ for every natural number $n$.
6. (Expansion of a value of the process) Let $k \ge 0$, with $k \le N$ if the expansion stops at $N$. Then for every $n \ge 0$ the $n$th value of the process for $\xi_k$ is $\xi_{k+n}$ and the $n$th term of its expansion is $a_{k+n}$. If the expansion of $x$ stops at $N$, that of $\xi_k$ stops at $N - k$; if it does not stop, neither does that of $\xi_k$.
7. (Adding an integer) Let $m$ be an integer. The $0$th value of the process for $x + m$ is $x + m$, and if $x \notin \mathbb{Z}$ its $n$th value is $\xi_n$ for every natural number $n$. The expansion of $x + m$ is $a_0 + m, a_1, \dots, a_N$, stopping at $N$, if that of $x$ stops at $N$, and $a_0 + m, a_1, a_2, \dots$ otherwise.
:::

## 직관

유한 연분수의 값을 거꾸로 풀어 항을 되찾는 과정입니다. $x = [a_0; a_1, a_2, \dots]$라면 $a_0$은 $x$의 바닥이어야 하고(첫 항이 값의 바닥이라는 것, [[infinite-continued-fraction|무한 단순 연분수]]의 (2)), 남은 부분 $x - a_0$의 역수가 다음 꼬리 $[a_1; a_2, \dots]$의 값이어야 합니다. 그래서 "바닥을 떼고 남은 소수 부분을 뒤집는다"를 되풀이하면 항이 차례로 나옵니다. 되풀이할 때마다 남는 수가 $\xi_n$이고(전개가 멈추지 않으면 이것이 꼬리의 값, 곧 완전몫 $r_n$이라는 것을 이 단원의 다음 항목에서 봅니다), $x = [a_0; \dots, a_{n-1}, \xi_n]$은 지금까지 뗀 항과 아직 풀지 않은 부분을 한 줄에 적은 것입니다(3).

남은 부분 $\xi_n - a_n$이 $0$이 되면, 곧 $\xi_n$이 정수가 되면 뒤집을 것이 없으므로 멈춥니다. 정의에서는 멈춘 뒤에도 함수 $g$가 값을 내도록 $g(r) = r$로 두었지만, 그 뒤의 값은 전개에 넣지 않습니다. $N \ge 1$이면 멈춘 자리의 항 $a_N = \xi_N$은 그 앞에서 뒤집은 수이므로 $1$보다 커서 $2$ 이상이고(2), 그래서 이 과정은 유리수의 두 표현 가운데 끝항이 $1$이 아닌 쪽을 냅니다(4). 유리수에서는 $\xi_n$을 분수로 적은 분자와 분모가 [[euclidean-algorithm|유클리드 호제법]]의 나머지를 따라갑니다(아래 $-\tfrac{13}{9}$의 예).

뒤집은 수가 늘 $1$보다 크다는 것($\xi_{n+1} > 1$)이 둘째 항부터 자연수가 나오는 까닭입니다. 첫 항 $a_0 = \lfloor x \rfloor$만은 음수나 $0$일 수 있습니다. $\xi_k$에서 다시 시작하면 같은 계산을 $k$번째부터 되풀이하는 것이므로, $\xi_k$의 전개는 $x$의 전개에서 앞의 $k$개 항을 뗀 것입니다(6. 전개가 $N$에서 멈추면 $k \le N$일 때).

## 증명

:::idea
(1)은 [[floor-function|바닥 함수]]의 (1), (3), (5)를 $\xi_n$에 쓴 것이다. (2)는 멈춤 번호가 가장 작은 번호라는 것과 (1)에서, (3)은 $n$에 대한 귀납으로 [[finite-continued-fraction|유한 연분수]]의 (3)의 (ii)를 쓰고, (4), (5)는 (2), (3)을 모은 것이다. (6)은 [[recursion-theorem|재귀 정리]]의 유일성으로 $\xi_k$에서 시작한 함수가 $j$에서의 값이 $\rho(j + k)$인 함수와 같다는 것에서 나온다.
:::

:::hint
(3)의 귀납에서 $n$에서 $n + 1$로 갈 때 $\xi_n$이 정수가 아니어야 $\xi_n = a_n + \dfrac{1}{\xi_{n+1}}$을 쓸 수 있다. $n + 1 \le N$이면 $n < N$이므로 그렇다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 바닥 함수의 번호는 "바닥 (1)"처럼, 유한 연분수의 번호는 "연분수 (3)의 (ii)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 자연수는 양의 정수이고, 정수 $c$가 $1 \le c$이면 $c$는 자연수이다.

**(1)** (i) $a_n = \lfloor \xi_n \rfloor$은 정수이고 바닥 (1)에 의해 $a_n \le \xi_n < a_n + 1$이다. $\xi_0 = \rho(1) = x$이므로 $a_0 = \lfloor x \rfloor$이다.

(ii) $\xi_n \notin \mathbb{Z}$이면 바닥 (5)에 의해 $0 < \xi_n - a_n < 1$이고 $\dfrac{1}{\xi_n - a_n} > 1$이며, $g$의 정의에 의해 $\xi_{n+1} = g(\xi_n) = \dfrac{1}{\xi_n - a_n}$이다. 따라서 $\xi_n - a_n = \dfrac{1}{\xi_{n+1}}$이고 $\xi_n = a_n + \dfrac{1}{\xi_{n+1}}$이다. $1 \le \xi_{n+1}$이므로 바닥 (1)의 (i)을 정수 $1$에 쓰면 $1 \le \lfloor \xi_{n+1} \rfloor = a_{n+1}$이고, $a_{n+1}$은 자연수이다.

(iii) $\xi_n \in \mathbb{Z}$이면 바닥 (3)에 의해 $a_n = \lfloor \xi_n \rfloor = \xi_n$이고, $g$의 정의에 의해 $\xi_{n+1} = g(\xi_n) = \xi_n$이다.

**(2)** (i) $N$은 집합 $\{n \ge 0 : \xi_n \in \mathbb{Z}\}$의 최소 원소이므로 $0 \le n < N$이면 $\xi_n \notin \mathbb{Z}$이다. $1 \le n \le N$이면 $0 \le n - 1 < N$이므로 $\xi_{n-1} \notin \mathbb{Z}$이고, (1)의 (ii)를 $n - 1$에 쓰면 $\xi_n > 1$이고 $a_n$은 자연수이다. $\xi_N \in \mathbb{Z}$이므로 (1)의 (iii)에 의해 $a_N = \xi_N$이다. $N \ge 1$이면 $a_N = \xi_N > 1$인 정수이므로 $a_N - 1$은 자연수이고 $a_N \ge 2$이다. 마지막 문장은 $n \ge N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = N$이면 자명하고, $n \ge N$에서 $\xi_n = \xi_N$이면 $\xi_n \in \mathbb{Z}$이므로 (1)의 (iii)에 의해 $\xi_{n+1} = \xi_n = \xi_N$이다. 따라서 $a_n = \lfloor \xi_n \rfloor = \lfloor \xi_N \rfloor = a_N$이다.

(ii) 집합이 공집합이므로 모든 $n \ge 0$에서 $\xi_n \notin \mathbb{Z}$이고, $n \ge 1$이면 (1)의 (ii)를 $n - 1$에 쓰면 나머지가 나온다.

**(3)** 가정을 만족하는 자연수 $n$에 대한 귀납으로 보인다. 가정에서 $n \le N$이면 $n - 1 < N$이므로, 어느 경우든 $\xi_{n-1} \notin \mathbb{Z}$이고 (2)에 의해 $a_1, \dots, a_{n-1}$은 자연수, $\xi_n > 1$이다. 따라서 $a_0, \dots, a_{n-1}, \xi_n$은 $1$번째 이후의 항이 양수인 유한 연분수이다.

$n = 1$이면 $\xi_0 \notin \mathbb{Z}$이므로 (1)의 (ii)와 연분수 (1)에 의해 $x = \xi_0 = a_0 + \dfrac{1}{\xi_1} = [a_0; \xi_1]$이다.

$n$에서 성립하고 $n + 1$도 가정을 만족한다고 하자. $n < n + 1$이므로 앞 문단의 까닭으로 $\xi_n \notin \mathbb{Z}$이고, (1)의 (ii)에 의해 $\xi_n = a_n + \dfrac{1}{\xi_{n+1}}$이다. 또 $a_n$은 자연수이고 $\xi_{n+1} > 0$이다. 연분수 (3)의 (ii)를 항이 $n + 1 \ge 2$개인 유한 연분수 $a_0, \dots, a_n$과 $t = \xi_{n+1}$에 쓰면
$$
\begin{aligned}
&[a_0; \dots, a_{n-1}, a_n, \xi_{n+1}] \\
&\quad = \Bigl[a_0; \dots, a_{n-1}, a_n + \frac{1}{\xi_{n+1}}\Bigr] \\
&\quad = [a_0; \dots, a_{n-1}, \xi_n] = x
\end{aligned}
$$
이다.

**(4)** $N = 0$이면 $\xi_0 = x \in \mathbb{Z}$이므로 (1)의 (iii)에 의해 $a_0 = x$이고, 연분수 (1)에 의해 $[a_0;] = a_0 = x$이다. $N \ge 1$이면 (3)을 $n = N$에 쓰고 (2)의 $\xi_N = a_N$을 넣으면 $x = [a_0; \dots, a_{N-1}, a_N]$이다. 어느 경우든 $a_0$은 정수이고 (2)에 의해 $a_1, \dots, a_N$은 자연수이므로 $a_0, \dots, a_N$은 유한 단순 연분수이고, [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 (1)에 의해 $x$는 유리수이다. $N = 0$이거나 $a_N \ge 2$이므로 이 표현은 끝항이 $1$이 아닌 표현이다.

**(5)** $a_0$은 정수이고 (2)의 (ii)에 의해 $n \ge 1$에서 $a_n$은 자연수이므로 $a_0, a_1, \dots$는 무한 단순 연분수이다. 나머지는 (3)이다.

**(6)** $\xi_k$에서 시작한 함수를 $\rho'$($\rho'(1) = \xi_k$, $\rho'(j+1) = g(\rho'(j))$)라 하자. 재귀 정리의 (1)에 의해 $j$에서의 값이 $\rho(j + k)$인 함수 $\sigma : \mathbb{N} \to \mathbb{R}$가 있고, $\sigma(1) = \rho(k+1) = \xi_k$, $\sigma(j+1) = \rho(j+k+1) = g(\rho(j+k)) = g(\sigma(j))$이다. 재귀 정리의 유일성에 의해 $\rho' = \sigma$이므로 $\xi_k$의 전개 과정의 $n$번째 값은 $\rho'(n+1) = \rho(k+n+1) = \xi_{k+n}$이고, 그 바닥은 $a_{k+n}$이다.

따라서 $\xi_k$의 전개에 대한 집합은 $\{n \ge 0 : \xi_{k+n} \in \mathbb{Z}\}$이다. $x$의 전개가 $N$에서 멈추고 $k \le N$이면 $N - k$는 이 집합에 들고, $0 \le n < N - k$이면 $k + n < N$이므로 $\xi_{k+n} \notin \mathbb{Z}$이다. 따라서 최소 원소는 $N - k$이다. $x$의 전개가 멈추지 않으면 모든 $\xi_{k+n}$이 정수가 아니므로 이 집합은 공집합이다.

**(7)** $x + m$의 전개 과정의 값을 $\xi'_n$, 항을 $a'_n$이라 하자. $\xi'_0 = x + m$이고, 바닥 (2)에 의해 $a'_0 = \lfloor x + m \rfloor = a_0 + m$이다.

$x \in \mathbb{Z}$이면 $x + m \in \mathbb{Z}$이므로 두 전개는 모두 $0$에서 멈추고, 전개는 $a_0$과 $a_0 + m$이다.

$x \notin \mathbb{Z}$이면 $x + m \notin \mathbb{Z}$이고(그렇지 않으면 $x = (x + m) - m$이 정수이다),
$$
\begin{aligned}
\xi'_1 &= g(x + m) \\
&= \frac{1}{(x + m) - (a_0 + m)} \\
&= \frac{1}{x - a_0} = g(x) = \xi_1
\end{aligned}
$$
이다. $n \ge 1$에서 $\xi'_n = \xi_n$이면 $\xi'_{n+1} = g(\xi'_n) = g(\xi_n) = \xi_{n+1}$이므로, 수학적 귀납법에 의해 모든 자연수 $n$에서 $\xi'_n = \xi_n$이고 $a'_n = a_n$이다. $\xi'_0$과 $\xi_0$은 둘 다 정수가 아니므로 두 집합 $\{n \ge 0 : \xi'_n \in \mathbb{Z}\}$와 $\{n \ge 0 : \xi_n \in \mathbb{Z}\}$는 같고, 두 전개는 같은 번호에서 멈추거나 둘 다 멈추지 않는다. $\blacksquare$
:::

## 예시와 반례

:::example[$-\tfrac{13}{9}$의 연분수 전개]
$x = -\tfrac{13}{9} = -1.44\cdots$이면 $-2 \le x < -1$이므로 $a_0 = -2$이고, 계산은 다음과 같습니다.
$$
\begin{aligned}
\xi_0 &= -\tfrac{13}{9}, & a_0 &= -2, & \xi_0 - a_0 &= \tfrac{5}{9}, \\
\xi_1 &= \tfrac{9}{5}, & a_1 &= 1, & \xi_1 - a_1 &= \tfrac{4}{5}, \\
\xi_2 &= \tfrac{5}{4}, & a_2 &= 1, & \xi_2 - a_2 &= \tfrac{1}{4}, \\
\xi_3 &= 4, & a_3 &= 4. & &
\end{aligned}
$$
$\xi_3$이 처음으로 정수이므로 멈춤 번호는 $N = 3$이고, (4)에 의해 $-\tfrac{13}{9} = [-2; 1, 1, 4]$입니다. 뒤에서부터 확인하면 $[1; 4] = \tfrac{5}{4}$, $[1; \tfrac{5}{4}] = \tfrac{9}{5}$, $-2 + \tfrac{5}{9} = -\tfrac{13}{9}$입니다. 항 $-2, 1, 1, 4$는 [[euclidean-algorithm|유클리드 호제법]]을 $(-13, 9)$에서 시작했을 때의 몫과 같습니다($-13 = 9 \cdot (-2) + 5$, $9 = 5 \cdot 1 + 4$, $5 = 4 \cdot 1 + 1$, $4 = 1 \cdot 4$). (3)을 $n = 2$에 쓰면 $-\tfrac{13}{9} = [-2; 1, \tfrac{5}{4}]$입니다.
:::

:::example[$\sqrt{11}$의 연분수 전개]
$9 < 11 < 16$이므로 $3 < \sqrt{11} < 4$이고 $a_0 = 3$입니다. $(\sqrt{11} - 3)(\sqrt{11} + 3) = 2$를 쓰면
$$
\begin{aligned}
\xi_1 &= \frac{1}{\sqrt{11} - 3} = \frac{\sqrt{11} + 3}{2}, \\
\xi_2 &= \frac{1}{\xi_1 - 3} = \frac{2}{\sqrt{11} - 3} = \sqrt{11} + 3, \\
\xi_3 &= \frac{1}{\xi_2 - 6} = \frac{1}{\sqrt{11} - 3} = \xi_1
\end{aligned}
$$
입니다. $3 < \xi_1 < \tfrac{7}{2}$이고 $6 < \xi_2 < 7$이므로 $a_1 = 3$, $a_2 = 6$이고, $\xi_0$, $\xi_1$, $\xi_2$는 정수가 아닙니다. $\xi_3 = \xi_1$이고 $\xi_{n+1} = g(\xi_n)$이므로 귀납으로 모든 $n \ge 1$에서 $\xi_{n+2} = \xi_n$이고, 어떤 $\xi_n$도 정수가 아닙니다. 따라서 $\sqrt{11}$의 전개는 멈추지 않고
$$
3, 3, 6, 3, 6, 3, 6, \dots
$$
입니다. (5)에 의해 예를 들어 $\sqrt{11} = [3; 3, 6, \xi_3] = \Bigl[3; 3, 6, \dfrac{\sqrt{11} + 3}{2}\Bigr]$입니다. (6)에 의해 $\xi_1 = \dfrac{3 + \sqrt{11}}{2}$의 전개는 $\sqrt{11}$의 전개에서 첫 항을 뗀 $3, 6, 3, 6, \dots$입니다.
:::

:::counterexample[멈추지 않고 계속 적은 $\tfrac{1}{4}$의 항]
$x = \tfrac{1}{4}$이면 $a_0 = 0$, $\xi_1 = 4$이고 $\xi_1$이 정수이므로 $N = 1$, 전개는 $0, 4$이며 $[0; 4] = \tfrac{1}{4}$입니다. 멈춤 번호를 무시하고 $n \ge N$의 항까지 모두 적으면 (2)에 의해 $\xi_n = 4$이므로 열 $0, 4, 4, 4, \dots$가 되고, 이것은 무한 단순 연분수입니다. 그러나 그 값 $y$는 [[infinite-continued-fraction|무한 단순 연분수]]의 (2)를 $k = 1$에 쓰면 $y < c_1 = [0; 4] = \tfrac{1}{4}$이어서 $x$와 다릅니다. 멈춘 뒤의 값을 전개에 넣지 않는 것은 이 때문입니다.
:::

## 확인 질문

:::check[$\tfrac{3}{10}$의 연분수 전개와 멈춤 번호는?]
$\xi_0 = \tfrac{3}{10}$, $a_0 = 0$이고 $\xi_1 = \tfrac{10}{3}$, $a_1 = 3$, $\xi_1 - a_1 = \tfrac{1}{3}$이며 $\xi_2 = 3$은 정수입니다. 따라서 $N = 2$이고 전개는 $0, 3, 3$, 곧 $\tfrac{3}{10} = [0; 3, 3]$입니다. 끝항이 $1$인 다른 표현 $[0; 3, 2, 1]$은 이 과정에서 나오지 않습니다.
:::

:::check[멈춤 번호 $N$이 $1$ 이상일 때 마지막 항 $a_N$이 $1$일 수 있는가?]
없습니다. $N \ge 1$이면 $\xi_N$은 앞의 $\xi_{N-1}$에서 뒤집어 얻은 수라 $\xi_N > 1$이고, 정수이므로 $a_N = \xi_N \ge 2$입니다((2)). $N = 0$이면 $a_0 = x$는 $1$을 포함해 아무 정수나 될 수 있습니다.
:::
