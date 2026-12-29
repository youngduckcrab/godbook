---
title: 귀환 시각의 합 공식
title_en: Return Time Formula
aliases: [처음 돌아오는 시각, 귀환 시각, 카츠의 공식(에르고딕이라고 가정하지 않는 꼴), return time, first return time, Kac's formula, Kac's lemma]
kind: theorem
field: dynamical-systems
msc: ["37A05", "37B20", "28D05"]
level: undergrad
summary: "집합의 점이 그 집합으로 처음 돌아오는 시각을 정하고, 그 시각을 자연수 N 에서 잘라 적분한 값이 N 번 안에 그 집합을 지나는 점들의 확률과 정확히 같다는 것을 증명한다. N 을 키우면 처음 돌아오는 시각은 적분가능하고 적분은 1 이하이다."
requires: [measure-preserving-map, poincare-recurrence-theorem, set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, integral-on-a-set-algebra, extended-nonnegative-reals, series-in-extended-nonnegative-reals, set-algebra-probability-from-a-measure-space, measure-preserving-map-examples, limits-preserve-inequalities, indicator-function]
proof: full
sources:
  - ref: afp-ergodic-theory
    loc: "Recurrence.thy 의 return_time_function (:566), first_entrance_set (:671), kac_formula_nonergodic (:2164), return_time_integrable (:2178)"
    checked: original
    note: "처음 돌아오는 시각의 적분이 A 의 모든 역상의 합집합의 측도와 같다는 정리이다. 출처는 돌아오지 않는 점에서 시각을 0 으로 두고 σ-대수 위의 적분으로 다루며, 유한한 측도에서 이 함수가 적분가능하다는 것을 바로 뒤의 return_time_integrable 에 둔다. (4)가 이것에 해당한다. 이 항목은 N 에서 자른 등식 (2)를 먼저 보이고 극한으로 (4)를 얻는다. 출처의 증명은 A 에 처음 들어가는 때에 따른 집합(first_entrance_set)을 쓰고, (2)의 증명은 A 를 마지막으로 지나는 때로 나눈다."
  - ref: kocsard-ergodic-theory
    loc: "5.2절 (p.22)"
    checked: original
    note: "출처는 확률이 양수인 가측집합 A 에서 처음 돌아오는 시각을 정하고, 재귀 정리의 따름정리(Corollary 3.4)에 의해 그것이 거의 모든 점에서 정해진다고 적는다. 이 항목은 돌아오지 않는 점에서 값을 ∞ 로 두며, (4)의 첫 문장이 출처의 그 말에 해당한다. 출처의 이 절은 이어서 첫 귀환 사상이 확률을 보존한다는 것(Theorem 5.1)으로 간다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측계와 $T^{-n}(A)$는 [[measure-preserving-map|보측변환]]의 것이고, "$N$번 안에 돌아오지 않는 점"의 집합 $A_{>N}$과 한 번도 돌아오지 않는 점의 집합 $A_\infty$는 [[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]의 것이다. $\mu$-영집합과 $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, $\chi_A$는 [[indicator-function|지시함수]]이다. 단순함수는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것, 적분가능한 함수와 급수 표현은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이고, $\infty$와 $[0, \infty]$의 순서는 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $A \in \mathcal{A}$이다. $A = \emptyset$이어도 된다.

**처음 돌아오는 시각.** $x \in A$라 하자. $T^n(x) \in A$인 자연수 $n$이 있으면 그 가운데 가장 작은 것을, 없으면 $\infty$를 $\operatorname{ret}_A(x)$로 쓰고 $x$가 $A$로 **처음 돌아오는 시각** 또는 **귀환 시각**(return time)이라 한다. $x \notin A$에서는 정하지 않는다.

**실숫값으로 고친 함수.** $\operatorname{ret}_A$는 값이 $\infty$일 수 있고 $A$에서만 정해지므로, $X$ 위의 실숫값 함수 둘을 따로 정한다. $0$ 이상인 정수 $N$에 대하여
$$
\operatorname{ret}_{A,N}(x) =
\begin{cases}
\min\{\operatorname{ret}_A(x), N\} \\
\qquad\quad (x \in A\text{일 때}) \\
0 \quad (x \notin A\text{일 때})
\end{cases}
$$
으로 둔다. $\operatorname{ret}_A(x) = \infty$이면 $\min\{\operatorname{ret}_A(x), N\} = N$이다. 또 $x \in A$이고 $\operatorname{ret}_A(x) < \infty$이면 $\operatorname{ret}_A^{\circ}(x) = \operatorname{ret}_A(x)$, 나머지 $x$에서는 $\operatorname{ret}_A^{\circ}(x) = 0$으로 둔다.

**$N$번 안에 $A$를 지나는 점.** $0$ 이상인 정수 $N$에 대하여
$$
V_N = \bigcup_{n=0}^{N-1} T^{-n}(A)
$$
로 둔다. 곧 $V_N$은 $0 \le n \le N - 1$인 어떤 정수 $n$에서 $T^n(x) \in A$인 점 전체의 집합이다. $V_0 = \emptyset$이고 $V_1 = A$이다.

다음이 성립한다. $N$은 $0$ 이상인 정수이다.

1. (귀환 시각의 집합) $x \in A$이고 $n$이 $0$ 이상인 정수이면, $\operatorname{ret}_A(x) > n$인 것은 정확히 $x \in A_{>n}$일 때이다. $\operatorname{ret}_A(x) = \infty$인 것은 정확히 $x \in A_\infty$일 때이고, 자연수 $n$에서 $\{x \in A : \operatorname{ret}_A(x) = n\} = A_{>n-1} - A_{>n}$은 $\mathcal{A}$의 원소이다. 모든 점에서 $\operatorname{ret}_{A,N} = \sum_{n=0}^{N-1} \chi_{A_{>n}}$이고, $\operatorname{ret}_{A,N}$은 단순함수이다.
2. (유한한 등식)
   $$
   \begin{aligned}
   \int \operatorname{ret}_{A,N}\,d\mu &= \sum_{n=0}^{N-1} \mu(A_{>n}) \\
   &= \mu(V_N)
   \end{aligned}
   $$
   이다.
3. (극한) 자연수 $N$에서의 항이 $\mu(V_N)$인 수열은 단조증가하고 $\mu(A)$ 이상 $1$ 이하인 실수로 수렴한다. 이 극한을 $v$로 쓰면 $v = \sum_{n=1}^{\infty} \mu(A_{>n-1})$이고, 모든 $N$에서 $\mu(V_N) \le v$이다.
4. (귀환 시각의 적분) $\mu$-거의 모든 $x$에서, $x \in A$이면 $\operatorname{ret}_A(x) < \infty$이다. $\operatorname{ret}_A^{\circ}$는 적분가능하고, $j$번째 항이 $\chi_{A_{>j-1}}$인 단순함수열은 그 급수 표현이며
   $$
   \begin{aligned}
   \int \operatorname{ret}_A^{\circ}\,d\mu &= v \\
   &= \lim_{N \to \infty} \mu(V_N) \le 1
   \end{aligned}
   $$
   이다. $\mu(A) > 0$이면 $A$ 위의 귀환 시각의 평균 $\dfrac{1}{\mu(A)} \displaystyle\int \operatorname{ret}_A^{\circ}\,d\mu$는 $1$ 이상 $\dfrac{1}{\mu(A)}$ 이하이다.
:::

:::english
Measure-preserving systems and $T^{-n}(A)$ are as in the entry on measure-preserving maps, and the set $A_{>N}$ of points not returning within $N$ steps and the set $A_\infty$ of points that never return are as in the entry on the Poincaré recurrence theorem. $\mu$-null sets and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space, and $\chi_A$ is the indicator function. Simple functions are as in the entry on simple functions on an algebra of sets, integrable functions and series representations are as in the entry on integrable functions on an algebra of sets, and $\infty$ and the order of $[0, \infty]$ are as in the entry on extended nonnegative real numbers. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $A \in \mathcal{A}$. $A = \emptyset$ is allowed.

**The first return time.** Let $x \in A$. If there is a natural number $n$ with $T^n(x) \in A$, we write $\operatorname{ret}_A(x)$ for the least one, and otherwise $\operatorname{ret}_A(x) = \infty$; it is called the **first return time** or **return time** of $x$ to $A$. It is not defined for $x \notin A$.

**Real-valued modifications.** Since $\operatorname{ret}_A$ may take the value $\infty$ and is defined only on $A$, we define two real-valued functions on $X$ separately. For an integer $N \ge 0$ put
$$
\operatorname{ret}_{A,N}(x) =
\begin{cases}
\min\{\operatorname{ret}_A(x), N\} \\
\qquad\quad (\text{if } x \in A) \\
0 \quad (\text{if } x \notin A).
\end{cases}
$$
If $\operatorname{ret}_A(x) = \infty$, then $\min\{\operatorname{ret}_A(x), N\} = N$. Also put $\operatorname{ret}_A^{\circ}(x) = \operatorname{ret}_A(x)$ if $x \in A$ and $\operatorname{ret}_A(x) < \infty$, and $\operatorname{ret}_A^{\circ}(x) = 0$ for all other $x$.

**Points visiting $A$ within $N$ steps.** For an integer $N \ge 0$ put
$$
V_N = \bigcup_{n=0}^{N-1} T^{-n}(A).
$$
That is, $V_N$ is the set of all points $x$ with $T^n(x) \in A$ for some integer $n$ with $0 \le n \le N - 1$. Then $V_0 = \emptyset$ and $V_1 = A$.

The following hold. $N$ is an integer $\ge 0$.

1. (Sets of return times) If $x \in A$ and $n$ is an integer $\ge 0$, then $\operatorname{ret}_A(x) > n$ if and only if $x \in A_{>n}$. $\operatorname{ret}_A(x) = \infty$ if and only if $x \in A_\infty$, and for a natural number $n$ the set $\{x \in A : \operatorname{ret}_A(x) = n\} = A_{>n-1} - A_{>n}$ is an element of $\mathcal{A}$. At every point $\operatorname{ret}_{A,N} = \sum_{n=0}^{N-1} \chi_{A_{>n}}$, and $\operatorname{ret}_{A,N}$ is a simple function.
2. (Finite identity)
   $$
   \begin{aligned}
   \int \operatorname{ret}_{A,N}\,d\mu &= \sum_{n=0}^{N-1} \mu(A_{>n}) \\
   &= \mu(V_N)
   \end{aligned}
   $$
3. (Limit) The sequence whose term at a natural number $N$ is $\mu(V_N)$ is increasing and converges to a real number that is at least $\mu(A)$ and at most $1$. If this limit is denoted by $v$, then $v = \sum_{n=1}^{\infty} \mu(A_{>n-1})$, and $\mu(V_N) \le v$ for every $N$.
4. (Integral of the return time) For $\mu$-almost every $x$, if $x \in A$, then $\operatorname{ret}_A(x) < \infty$. $\operatorname{ret}_A^{\circ}$ is integrable, the sequence of simple functions whose $j$-th term is $\chi_{A_{>j-1}}$ is a series representation of it, and
   $$
   \begin{aligned}
   \int \operatorname{ret}_A^{\circ}\,d\mu &= v \\
   &= \lim_{N \to \infty} \mu(V_N) \le 1
   \end{aligned}.
   $$
   If $\mu(A) > 0$, the mean $\dfrac{1}{\mu(A)} \displaystyle\int \operatorname{ret}_A^{\circ}\,d\mu$ of the return time over $A$ is at least $1$ and at most $\dfrac{1}{\mu(A)}$.
:::

## 직관

[[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]는 거의 모든 점이 돌아온다고 말하지만 얼마나 기다리는지는 말하지 않습니다. 이 항목은 기다리는 시간의 평균을 셈합니다.

$V_N$의 점 $x$를 하나 잡고, 시각 $0$부터 $N - 1$까지 가운데 $A$를 **마지막으로** 지나는 때를 $n$이라 합시다. 그때의 점 $T^n(x)$는 $A$에 있고, 남은 $N - 1 - n$걸음 동안 $A$로 돌아오지 않습니다. 그래서 $V_N$은 마지막으로 지나는 때에 따라 $N$개의 조각으로 나뉘고, $T$가 확률을 보존하므로 각 조각의 확률은 "그만큼 돌아오지 않을 확률"입니다. 다른 한편 처음 돌아오는 시각은 "아직 돌아오지 않은 걸음"을 하나씩 센 것이므로, 그 적분도 같은 확률들의 합입니다.

첫 방문이 아니라 마지막 방문으로 나누는 데에 까닭이 있습니다. $T$를 거슬러 갈 수 없어도 방문한 뒤의 걸음은 앞으로만 따라가면 되기 때문입니다.

## 증명

:::idea
$\operatorname{ret}_{A,N}$은 $\chi_{A_{>n}}$들의 합이고, $V_N$은 $T^{-n}(A_{>N-1-n})$들의 서로소인 합집합이다. 두 쪽의 확률의 합이 순서만 다르다.
:::

:::hint
$x \in V_N$에서 $T^n(x) \in A$이고 $0 \le n \le N - 1$인 가장 큰 $n$을 잡는다. $T^n(x)$가 어느 집합에 드는지 본다.
:::

:::proof
**(1)** $\operatorname{ret}_A(x) > n$인 것은 정확히 $1 \le i \le n$인 모든 정수 $i$에서 $T^i(x) \notin A$일 때, 곧 $x \in A_{>n}$일 때이다. $\operatorname{ret}_A(x) = \infty$인 것은 $A_\infty$의 정의이다. $\operatorname{ret}_A(x) = n$인 것은 정확히 $\operatorname{ret}_A(x) > n - 1$이고 $\operatorname{ret}_A(x) > n$이 아닐 때이며, $A_{>n-1}$과 $A_{>n}$은 $\mathcal{A}$의 원소이다(푸앵카레의 재귀 정리의 (1)의 (i)). $x \in A$이면 $\sum_{n=0}^{N-1} \chi_{A_{>n}}(x)$는 $0 \le n \le N - 1$이고 $n < \operatorname{ret}_A(x)$인 정수 $n$의 개수이므로 $\min\{\operatorname{ret}_A(x), N\}$이고, $x \notin A$이면 $0$이다. $\chi_{A_{>n}}$들은 단순함수이므로 그 유한 합도 단순함수이다.

**(2)** $N = 0$이면 모두 $0$이다. $N \ge 1$이라 하자. 첫 등식은 (1)과 단순함수의 적분의 선형성([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (iii), (2)의 (i))에서 나온다.

$0 \le n \le N - 1$인 정수 $n$에 대하여 $D_n$을 $T^n(x) \in A$이고 $n < i \le N - 1$인 모든 정수 $i$에서 $T^i(x) \notin A$인 $x$ 전체의 집합이라 하자. $x \in V_N$이면 $0 \le n \le N - 1$이고 $T^n(x) \in A$인 가장 큰 $n$이 하나 있고, $x$는 이 $n$의 $D_n$에만 든다. $D_n \subseteq V_N$이므로 $V_N$은 서로소인 $D_0, \dots, D_{N-1}$의 합집합이다. $i = n + m$으로 쓰면 $T^i(x) = T^m(T^n(x))$이므로, $x \in D_n$인 것은 정확히 $T^n(x) \in A$이고 $1 \le m \le N - 1 - n$인 모든 정수 $m$에서 $T^m(T^n(x)) \notin A$일 때이다. 곧
$$
D_n = T^{-n}(A_{>N-1-n})
$$
이다. [[measure-preserving-map|보측변환]]의 (1)의 (ii)에 의해 $\mu(D_n) = \mu(A_{>N-1-n})$이므로
$$
\begin{aligned}
\mu(V_N) &= \sum_{n=0}^{N-1} \mu(A_{>N-1-n}) \\
&= \sum_{n=0}^{N-1} \mu(A_{>n})
\end{aligned}
$$
이다. 첫 등식은 유한 가법성([[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (ii))이고 둘째는 더하는 순서를 거꾸로 한 것이다.

**(3)** $V_N \subseteq V_{N+1}$이므로 $(\mu(V_N))$은 단조증가하고 수렴한다([[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (ii)). 모든 자연수 $N$에서 $\mu(A) = \mu(V_1) \le \mu(V_N) \le 1$이므로 극한도 그 사이에 있다([[limits-preserve-inequalities|극한과 부등식]]의 (3)). (2)에 의해 $\mu(V_N)$은 $n$번째 항이 $\mu(A_{>n-1})$인 수열의 $N$번째 부분합이므로 그 극한 $v$는 급수의 합이고, 항이 $0$ 이상이므로 모든 부분합은 $v$ 이하이다([[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (2), (3)).

**(4)** (1)과 푸앵카레의 재귀 정리의 (3)에 의해 $\operatorname{ret}_A(x) = \infty$인 $x$ 전체의 집합 $A_\infty$는 $\mu$-영집합이다. $\sum_{j=1}^{\infty} \lVert \chi_{A_{>j-1}} \rVert_1 = \sum_{j=1}^{\infty} \mu(A_{>j-1}) = v < \infty$이다. $x \notin A_\infty$라 하자. $x \in A$이면 $\chi_{A_{>j-1}}(x) = 1$인 것은 정확히 $j - 1 < \operatorname{ret}_A(x)$일 때, 곧 $1 \le j \le \operatorname{ret}_A(x)$일 때이므로 급수의 합은 $\operatorname{ret}_A(x)$이다. $x \notin A$이면 모든 항이 $0$이다. 따라서 $\chi_{A_{>j-1}}$들은 $\operatorname{ret}_A^{\circ}$의 급수 표현이고, 적분은 $\sum_{j=1}^{\infty} \mu(A_{>j-1}) = v$이다. $\mu(A) > 0$이면 (3)의 $\mu(A) \le v \le 1$을 $\mu(A)$로 나눈다.
:::

## 예시와 반례

:::example[2배 사상에서 구간의 오른쪽 절반]
2배 사상 $T_2$([[measure-preserving-map-examples|보측변환의 예]])와 $A = [\tfrac{1}{2}, 1)$에서 $A_{>n} = [\tfrac{1}{2}, \tfrac{1}{2} + (\tfrac{1}{2})^{n+1})$이므로 $\lambda(A_{>n}) = (\tfrac{1}{2})^{n+1}$입니다. $V_N$은 처음 $N$개의 이진 숫자 가운데 $1$이 있는 점의 집합 $[(\tfrac{1}{2})^N, 1)$이고, (2)는
$$
\sum_{n=0}^{N-1} \bigl(\tfrac{1}{2}\bigr)^{n+1} = 1 - \bigl(\tfrac{1}{2}\bigr)^N
$$
이라는 등식입니다. $v = 1$이므로 $A$ 위의 귀환 시각의 평균은 $1 / \tfrac{1}{2} = 2$입니다. 점 $\tfrac{1}{2}$에서는 $\operatorname{ret}_A(\tfrac{1}{2}) = \infty$이고 $\operatorname{ret}_A^{\circ}(\tfrac{1}{2}) = 0$이지만, 한 점은 적분에 영향을 주지 않습니다.
:::

:::counterexample[극한이 1 보다 작은 경우]
$X = \{1, 2, 3, 4, 5\}$에 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)의 고른 확률을 주고, $T$가 $1, 2, 3$을 차례로 돌리고 $4$와 $5$를 서로 바꾼다고 합시다. $T$는 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)). $A = \{1\}$이면 $\operatorname{ret}_A(1) = 3$이므로 $\int \operatorname{ret}_A^{\circ}\,d\mu = \tfrac{3}{5}$입니다. $N \ge 3$이면 $V_N = \{1, 2, 3\}$이므로 $v = \tfrac{3}{5}$으로 맞습니다. 점 $4$와 $5$의 궤도는 $A$를 지나지 않아 $v$가 $1$이 되지 못합니다. 귀환 시각의 평균은 $3$이고 $\tfrac{1}{\mu(A)} = 5$보다 작습니다.
:::

## 확인 질문

:::check[$T$가 항등함수이면 $\operatorname{ret}_A$와 $v$는 무엇인가?]
$A$의 모든 점에서 $\operatorname{ret}_A(x) = 1$이고, $N \ge 1$이면 $V_N = A$이므로 $v = \mu(A)$입니다. $n \ge 1$이면 $A_{>n} = \emptyset$이어서 (2)의 가운데 합은 첫 항 $\mu(A_{>0}) = \mu(A)$뿐입니다. (4)의 평균이 $1$ 이상이라는 부등식에서 등호가 성립하는 예입니다.
:::

:::check[$\operatorname{ret}_A(x) \ge 10$인 $A$의 점들의 집합의 확률은 얼마 이하인가?]
$\operatorname{ret}_A(x) \ge 10$은 $\operatorname{ret}_A(x) > 9$와 같으므로 이 집합은 $A_{>9}$이고, [[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]의 (1)의 (ii)에 의해 확률은 $\tfrac{1}{10}$ 이하입니다. 이 항목으로도 알 수 있습니다. $\mu(A_{>0}), \dots, \mu(A_{>9})$는 모두 $\mu(A_{>9})$ 이상이고 그 합은 $\mu(V_{10}) \le 1$입니다.
:::
