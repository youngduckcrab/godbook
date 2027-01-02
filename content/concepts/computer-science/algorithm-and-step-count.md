---
title: 알고리즘과 걸음 수
title_en: Algorithms and Counting Steps
aliases: [알고리즘, 상태와 다음 상태, 불변식, 줄어드는 양으로 멈춤 보이기, 크기에 대한 재귀, algorithm, loop invariant, recursion on size]
kind: definition
field: computer-science
msc: ["68W40", "68Q25"]
level: undergrad
summary: 알고리즘을 상태의 집합, 끝난 상태, 다음 상태를 정하는 함수, 걸음마다의 비용으로 적는 이 강의의 약속이다. 줄어드는 양으로 멈춘다는 것을, 불변식으로 답이 맞다는 것을 보이는 법과, 크기가 작은 입력의 값으로 값을 정하는 재귀가 함수를 하나 정한다는 것을 증명한다.
requires: [set, subset, set-operations, cartesian-product, function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, strong-induction, recursion-theorem, order-properties-of-reals, sum-over-a-finite-set, division-theorem, floor-function, integer-logarithm]
sources:
  - ref: erickson-algorithms
    loc: "0.6절 Analyzing Algorithms, p.14–15"
    checked: original
    note: "출처는 알고리즘이 맞는 답을 낸다는 것과 빠르다는 것을 모두 증명해야 한다고 적고, 시간은 정해 둔 명령이나 지점을 몇 번 지나는지로 잴 수 있다고 설명한다. 상태의 집합과 다음 상태의 함수로 적은 정의와 (1)–(5)의 증명은 이 사이트가 적은 것이다."
  - ref: morin-open-data-structures
    loc: "The Model of Computation, latex/intro.tex:764–811"
    checked: original
    note: "출처는 낱말의 길이가 w 인 RAM 을 계산의 모형으로 두고 낱말 연산과 읽기·쓰기를 상수 시간으로 센다. 이 항목은 그런 기계를 정하지 않고, 무엇을 몇 번 세는지를 알고리즘마다 비용 함수로 정한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "An Introduction to Complexity Theory 의 Operations, source/s_basics_complexity.ptx:62–66"
    checked: original
    note: "출처는 연산이라는 말을 일부러 엄밀하게 정하지 않고, 컴퓨터마다 다른 상수는 무시할 수 있는 차이로 둔다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "부록 The Invariant Relation Theorem, src/App-Alg2.xml:51–66; 부록 An Introduction to Algorithms 의 Loops, src/App-Alg1.xml:70–73; 8.4절 연습문제 4번, src/S84.xml:419–433"
    checked: original
    note: "출처는 반복문에 들어가기 전에 참이고 한 번 돌 때마다 참으로 남는 관계를 invariant relation 이라 하고, 반복이 끝나면 그 관계가 끝난 뒤에도 참이라는 정리를 반복 횟수에 대한 귀납법으로 보인다. (2)를 반복문의 말로 적은 것이다. 반복문이 끝나지 않을 수도 있다는 주의는 반례 '처음 상태에 따라 멈추지 않는 알고리즘'과 같은 발상이다. 연습문제 4번의 점화식 T(0) = 0, T(n) = 1 + T(⌊n/2⌋) 은 예시 '크기에 대한 재귀로 이진 자릿수 세기'의 함수와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**알고리즘.** $X$가 [[set|집합]], $F$가 $X$의 부분집합이고, $N : X - F \to X$와 $c : X - F \to \{0, 1, 2, \dots\}$가 [[function|함수]]라 하자. 이 강의에서는 이 네 가지를 묶은 $(X, F, N, c)$를 **알고리즘**(algorithm)이라 한다. $X$의 원소를 **상태**(state), $F$의 원소를 **끝난 상태**, $N(x)$를 $x$의 **다음 상태**, $c(x)$를 상태 $x$에서 하는 한 걸음의 **비용**(cost)이라 한다.

**상태의 열.** 처음 상태 $x_0 \in X$를 정하면, [[recursion-theorem|재귀 정리]]에 의해 모든 정수 $k \ge 0$에서
$$
x_{k+1} = \begin{cases} N(x_k) & x_k \notin F \\ x_k & x_k \in F \end{cases}
$$
인 상태의 열 $x_0, x_1, x_2, \dots$가 정확히 하나 있다. $x_K \in F$인 정수 $K \ge 0$이 있으면 이 알고리즘은 $x_0$에서 **멈춘다**(halts)고 한다. 이때 가장 작은 그런 $K$를 **걸음 수**(number of steps), $x_K$를 $x_0$에서 시작한 **멈춘 상태**,
$$
\sum_{0 \le k < K} c(x_k)
$$
를 **비용**이라 한다. $x_0 \in F$이면 걸음 수와 비용은 $0$이다.

다음이 성립한다. $(X, F, N, c)$는 알고리즘이고 $x_0 \in X$이며 $x_0, x_1, \dots$는 위의 열이다.

1. (줄어드는 양과 멈춤) 함수 $\mu : X \to \{0, 1, 2, \dots\}$가 모든 $x \in X - F$에서 $\mu(N(x)) < \mu(x)$를 만족하면, 알고리즘은 $x_0$에서 멈추고 걸음 수는 $\mu(x_0)$ 이하이다.
2. (불변식) $P \subseteq X$가 $x_0 \in P$이고 모든 $x \in P - F$에서 $N(x) \in P$이면, 모든 $k \ge 0$에서 $x_k \in P$이다. 따라서 $x_0$에서 멈추면 멈춘 상태는 $P \cap F$에 속한다. 이런 $P$를 $x_0$에서 시작하는 **불변식**(invariant)이라 한다. $P$가 불변식이면 (1)과 (3)의 부등식은 $x \in P - F$에서만 성립해도 $x_0$에서의 결론이 나온다.
3. (비용의 상한) 알고리즘이 $x_0$에서 멈추고 걸음 수가 $K$라 하자.
   - (i) $C \ge 0$이 실수이고 모든 $x \in X - F$에서 $c(x) \le C$이면 비용은 $CK$ 이하이다.
   - (ii) 함수 $\mu : X \to \{0, 1, 2, \dots\}$가 모든 $x \in X - F$에서 $c(x) \le \mu(x) - \mu(N(x))$를 만족하면 비용은 $\mu(x_0)$ 이하이다.
4. (크기에 대한 재귀) $\mathcal{X}$, $Y$가 집합이고, $x \in \mathcal{X}$마다 **크기**라 부르는 정수 $|x| \ge 0$이 정해져 있다고 하자. $\mathcal{X}_{<x} = \{y \in \mathcal{X} : |y| < |x|\}$로 쓴다. $R$이 $x \in \mathcal{X}$와 함수 $h : \mathcal{X}_{<x} \to Y$의 순서쌍 $(x, h)$마다 $Y$의 원소 $R(x, h)$를 정하는 함수이면, 모든 $x \in \mathcal{X}$에서
   $$
   \Phi(x) = R\bigl(x, \Phi|_{\mathcal{X}_{<x}}\bigr)
   $$
   인 함수 $\Phi : \mathcal{X} \to Y$가 정확히 하나 있다. 이 $\Phi$를 규칙 $R$로 **크기에 대한 재귀로 정한** 함수라 한다.
5. (첫 걸음 떼기) $x_0 \notin F$이면, $x_0$에서 멈추는 것은 정확히 $N(x_0)$에서 멈출 때이다. 그때 두 멈춘 상태는 같고, $x_0$에서의 걸음 수는 $N(x_0)$에서의 걸음 수보다 $1$ 크며, $x_0$에서의 비용은 $N(x_0)$에서의 비용에 $c(x_0)$을 더한 것이다.

(4)로 정한 함수도 알고리즘이라 부른다. 이때는 $Y$를 답과 비용의 순서쌍의 집합으로 잡아 둘을 함께 정하고, 둘째 성분을 그 입력에서의 비용이라 한다.
:::

:::english
**Algorithm.** Let $X$ be a set, $F$ a subset of $X$, and $N : X - F \to X$ and $c : X - F \to \{0, 1, 2, \dots\}$ functions. In this course the quadruple $(X, F, N, c)$ is called an **algorithm**. The elements of $X$ are called **states**, the elements of $F$ **final states**, $N(x)$ the **next state** of $x$, and $c(x)$ the **cost** of the one step performed in the state $x$.

**Sequence of states.** Once an initial state $x_0 \in X$ is fixed, by the recursion theorem there is exactly one sequence of states $x_0, x_1, x_2, \dots$ such that for all integers $k \ge 0$
$$
x_{k+1} = \begin{cases} N(x_k) & x_k \notin F \\ x_k & x_k \in F. \end{cases}
$$
If there is an integer $K \ge 0$ with $x_K \in F$, we say that the algorithm **halts** from $x_0$. The least such $K$ is then called the **number of steps**, $x_K$ the **halting state** reached from $x_0$, and
$$
\sum_{0 \le k < K} c(x_k)
$$
the **cost**. If $x_0 \in F$, the number of steps and the cost are $0$.

The following hold, where $(X, F, N, c)$ is an algorithm, $x_0 \in X$, and $x_0, x_1, \dots$ is the sequence above.

1. (A decreasing quantity and halting) If a function $\mu : X \to \{0, 1, 2, \dots\}$ satisfies $\mu(N(x)) < \mu(x)$ for all $x \in X - F$, then the algorithm halts from $x_0$ and the number of steps is at most $\mu(x_0)$.
2. (Invariants) If $P \subseteq X$ satisfies $x_0 \in P$ and $N(x) \in P$ for all $x \in P - F$, then $x_k \in P$ for all $k \ge 0$. Hence, if the algorithm halts from $x_0$, the halting state belongs to $P \cap F$. Such a $P$ is called an **invariant** starting from $x_0$. If $P$ is an invariant, then it is enough that the inequalities in (1) and (3) hold for $x \in P - F$ to obtain the conclusions for $x_0$.
3. (Upper bounds for the cost) Suppose that the algorithm halts from $x_0$ with number of steps $K$.
   - (i) If $C \ge 0$ is a real number and $c(x) \le C$ for all $x \in X - F$, then the cost is at most $CK$.
   - (ii) If a function $\mu : X \to \{0, 1, 2, \dots\}$ satisfies $c(x) \le \mu(x) - \mu(N(x))$ for all $x \in X - F$, then the cost is at most $\mu(x_0)$.
4. (Recursion on size) Let $\mathcal{X}$ and $Y$ be sets, and for each $x \in \mathcal{X}$ let an integer $|x| \ge 0$, called its **size**, be given. Write $\mathcal{X}_{<x} = \{y \in \mathcal{X} : |y| < |x|\}$. If $R$ is a function that assigns an element $R(x, h)$ of $Y$ to each ordered pair $(x, h)$ of an $x \in \mathcal{X}$ and a function $h : \mathcal{X}_{<x} \to Y$, then there is exactly one function $\Phi : \mathcal{X} \to Y$ such that for all $x \in \mathcal{X}$
   $$
   \Phi(x) = R\bigl(x, \Phi|_{\mathcal{X}_{<x}}\bigr).
   $$
   This $\Phi$ is called the function **defined by recursion on size** by the rule $R$.
5. (Splitting off the first step) If $x_0 \notin F$, then the algorithm halts from $x_0$ exactly when it halts from $N(x_0)$. In that case the two halting states are equal, the number of steps from $x_0$ is one more than the number of steps from $N(x_0)$, and the cost from $x_0$ is the cost from $N(x_0)$ plus $c(x_0)$.

A function defined by (4) is also called an algorithm. In that case $Y$ is taken to be a set of ordered pairs of an answer and a cost, so that both are defined together, and the second component is called the cost for that input.
:::

## 직관

요리법을 생각해 보겠습니다. 지금 냄비와 도마 위에 무엇이 어떻게 놓여 있는지가 상태이고, 요리법은 그것을 보고 다음에 할 일을 하나로 정해 줍니다. 더 할 일이 없는 상태가 끝난 상태입니다. 같은 상태에서는 늘 같은 일을 하므로, 처음 상태만 정하면 그 뒤는 모두 정해집니다. $N$이 함수라는 말이 이것입니다.

이 약속으로 알고리즘에 대해 물을 것이 셋으로 나뉩니다.

- **멈추는가.** 한 걸음마다 줄어드는 $0$ 이상의 정수가 있으면 멈춥니다((1)). 층계를 내려가기만 하면 언젠가 바닥에 닿는 것과 같습니다.
- **답이 맞는가.** 처음에 참이고 한 걸음을 해도 참으로 남는 성질은 끝에서도 참입니다((2)). 끝난 상태이면서 그 성질을 만족하는 상태가 바로 원하는 답이 되게 성질을 고르는 것이 일입니다.
- **얼마나 드는가.** 걸음마다의 비용을 더합니다((3)).

무엇을 비용으로 셀지는 정하기 나름입니다. 정렬에서는 두 원소를 견주는 횟수를, 곱셈에서는 한 자리 곱셈의 횟수를 셉니다. 그래서 이 강의는 알고리즘마다 무엇을 세는지 진술에 적습니다. 실제 컴퓨터에서 몇 초가 걸리는지는 말하지 않습니다.

위의 정의는 계산할 수 있는지를 묻지 않습니다. $N$이 아무 함수여도 되기 때문입니다. 기계가 할 수 있는 일을 엄밀하게 정하는 것은 [[turing-machine|튜링 기계]]를 쓰는 다른 강의의 일이고, 이 강의는 $N$을 늘 규칙으로 적지만 그 규칙을 기계가 따를 수 있는지는 따지지 않습니다.

(4)는 큰 문제를 작은 문제의 답으로 푸는 방법을 위한 것입니다. 규칙 $R$은 "나보다 작은 입력의 답을 모두 안다면 내 답은 이것"이라고 말합니다. 그런 규칙만으로 답이 빠짐없이, 하나씩 정해진다는 것이 (4)입니다.

## 왜 성립하는가

(1)–(3)은 걸음의 번호에 대한 귀납법입니다. (4)는 크기가 $n$보다 작은 입력에서만 정한 함수를 $n$을 하나씩 늘려 가며 만들고, 그것들을 이어 붙입니다.

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을 쓴다.

**상태의 열.** $g : \mathbb{N} \times X \to X$를 $x \in F$이면 $g(n, x) = x$, 아니면 $g(n, x) = N(x)$로 정한다. 재귀 정리에 의해 $y(1) = x_0$이고 $y(n+1) = g(n, y(n))$인 $y : \mathbb{N} \to X$가 정확히 하나 있고, $x_k = y(k+1)$로 두면 된다. 멈추는 경우의 가장 작은 $K$는 정렬 원리에 의해 있다. $x_K \in F$이면 $k \ge K$인 모든 $k$에서 $x_k = x_K$이다. $0 \le k < K$이면 $x_k \notin F$이므로 $c(x_k)$가 정해지고, 비용은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**(2)** $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $x_0 \in P$이다. $x_k \in P$라 하자. $x_k \in F$이면 $x_{k+1} = x_k \in P$이고, 아니면 $x_k \in P - F$이므로 $x_{k+1} = N(x_k) \in P$이다. 멈추면 멈춘 상태 $x_K$는 $P$와 $F$에 모두 속한다. 마지막 문장은 아래 (1)과 (3)의 증명이 $x = x_k \notin F$인 상태에서만 부등식을 쓰기 때문이다. 그런 $x_k$는 $P - F$에 속한다.

**(1)** $x_0, \dots, x_k$가 모두 $F$에 속하지 않으면 $\mu(x_{k+1}) \le \mu(x_0) - (k + 1)$임을 $k \ge 0$에 대한 귀납법으로 보인다. $k = 0$이면 $\mu(x_1) < \mu(x_0)$이고 두 값이 정수이므로 (Z1)에 의해 $\mu(x_1) \le \mu(x_0) - 1$이다. $k$에서 참이고 $x_0, \dots, x_{k+1}$이 모두 $F$에 속하지 않으면, 같은 까닭으로 $\mu(x_{k+2}) \le \mu(x_{k+1}) - 1 \le \mu(x_0) - (k + 2)$이다.

$m = \mu(x_0) \ge 0$이라 하자. $x_0, \dots, x_m$이 모두 $F$에 속하지 않는다면 $\mu(x_{m+1}) \le m - (m + 1) = -1$이 되어 $\mu$의 값이 $0$ 이상이라는 것과 함께 성립하지 않는다. 따라서 $0 \le k \le m$이고 $x_k \in F$인 $k$가 있다. 곧 멈추고 걸음 수는 $m$ 이하이다.

**(3)** (i)은 $K$개의 항이 모두 $C$ 이하인 합이 $CK$ 이하라는 것이다(유한집합 위의 합의 (4)). (ii) $0 \le j \le K$인 정수 $j$에 대하여
$$
\sum_{0 \le k < j} c(x_k) \le \mu(x_0) - \mu(x_j)
$$
임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 양변이 $0$이다. $j < K$에서 참이면 $x_j \notin F$이므로 $c(x_j) \le \mu(x_j) - \mu(x_{j+1})$을 더해 $j + 1$에서의 부등식을 얻는다. $j = K$로 두고 $\mu(x_K) \ge 0$을 쓰면 비용은 $\mu(x_0)$ 이하이다.

**(5)** $x_0' = N(x_0) = x_1$에서 시작한 상태의 열은 $x_1, x_2, \dots$이다. 이 열이 $x_0'$에서 시작하는 열의 조건을 만족하고, 그런 열은 하나뿐이기 때문이다. $x_0 \notin F$이므로 $x_K \in F$인 가장 작은 $K$는 있다면 $1$ 이상이고, 뒤의 열에서는 번호가 $K - 1$이다. 멈춘 상태는 둘 다 $x_K$이고, 비용의 합에서 $k = 0$인 항 $c(x_0)$을 떼면 나머지가 $N(x_0)$에서의 비용이다.

**(4)의 유일성.** $\Phi$와 $\Psi$가 모두 조건을 만족한다고 하자. 크기에 대한 [[strong-induction|강한 귀납법]]으로 $\Phi(x) = \Psi(x)$를 보인다. $n \ge 0$이고 크기가 $n$보다 작은 모든 $y$에서 $\Phi(y) = \Psi(y)$라 하자($n = 0$이면 그런 $y$가 없다). $|x| = n$이면 $\Phi|_{\mathcal{X}_{<x}} = \Psi|_{\mathcal{X}_{<x}}$이므로 $\Phi(x) = R(x, \Phi|_{\mathcal{X}_{<x}}) = R(x, \Psi|_{\mathcal{X}_{<x}}) = \Psi(x)$이다.

**(4)의 존재.** 정수 $n \ge 0$에 대하여 $\mathcal{X}_n = \{x \in \mathcal{X} : |x| < n\}$이라 하자. $\mathcal{X}_0 = \emptyset$이고, $|x| = n$이면 $\mathcal{X}_{<x} = \mathcal{X}_n$이다. 정수 $n \ge 0$과 함수 $\varphi : \mathcal{X}_n \to Y$의 순서쌍 $(n, \varphi)$ 전체의 집합을 $W$라 하자. $(n, \varphi) \in W$에 대하여 $\varphi^+ : \mathcal{X}_{n+1} \to Y$를
$$
\varphi^+(x) = \begin{cases} \varphi(x) & |x| < n \\ R(x, \varphi) & |x| = n \end{cases}
$$
로 정한다. $(n, \varphi)$에 $(n + 1, \varphi^+)$을 대응시키는 함수 $W \to W$에 재귀 정리를 써서, $w_0 = (0, \emptyset)$에서 시작하는 $W$의 열 $w_0, w_1, \dots$를 얻는다. 귀납법에 의해 $w_n$의 첫째 성분은 $n$이다. 둘째 성분을 $\Phi_n : \mathcal{X}_n \to Y$라 하면 $\Phi_{n+1} = \Phi_n^+$이다. 특히 $\Phi_{n+1}$은 $\mathcal{X}_n$에서 $\Phi_n$과 같다. 따라서 귀납법에 의해 $m \ge n$이면 $\Phi_m$은 $\mathcal{X}_n$에서 $\Phi_n$과 같다.

$\Phi(x) = \Phi_{|x|+1}(x)$로 정하자. $|x| = n$이라 하면 $\Phi(x) = \Phi_n^+(x) = R(x, \Phi_n)$이다. $|y| < n$이면 $n \ge |y| + 1$이므로 $\Phi_n(y) = \Phi_{|y|+1}(y) = \Phi(y)$이다. 곧 $\Phi_n = \Phi|_{\mathcal{X}_{<x}}$이고, $\Phi(x) = R(x, \Phi|_{\mathcal{X}_{<x}})$이다. 규칙 $R$이 함수로 주어졌으므로 이 과정에서 고르는 일은 없다.
:::

## 예시와 반례

:::example[빼기를 되풀이해 몫과 나머지 구하기]
정수 $a \ge 0$과 $b \ge 1$을 정해 둡니다. 상태는 $0$ 이상인 정수의 순서쌍 $(q, r)$이고, $r < b$이면 끝난 상태입니다. 다음 상태는 $N(q, r) = (q + 1, r - b)$이고 뺄셈 한 번을 비용 $1$로 셉니다. 처음 상태는 $(0, a)$입니다. $a = 17$, $b = 5$이면 다음과 같습니다.

| 걸음 | $q$ | $r$ | $qb + r$ |
|---|---|---|---|
| 처음 | $0$ | $17$ | $17$ |
| $1$ | $1$ | $12$ | $17$ |
| $2$ | $2$ | $7$ | $17$ |
| $3$ | $3$ | $2$ | $17$ |

- **멈춘다.** $\mu(q, r) = r$은 한 걸음에 $b \ge 1$만큼 줄어드는 $0$ 이상의 정수이므로 (1)에 의해 멈춥니다.
- **답이 맞다.** $qb + r = a$인 상태의 집합이 불변식입니다. $(q + 1)b + (r - b) = qb + r$이기 때문입니다. 멈춘 상태에서는 $a = qb + r$이고 $0 \le r < b$이므로, [[division-theorem|나눗셈 정리]]의 몫과 나머지입니다.
- **비용.** 한 걸음에 $q$가 $1$씩 늘어 몫 $\lfloor a/b \rfloor$이 되므로 걸음 수와 비용은 $\lfloor a/b \rfloor$입니다. (1)이 준 상한은 $17$이지만 실제로는 $3$걸음입니다.
:::

:::example[크기에 대한 재귀로 이진 자릿수 세기]
$\mathcal{X} = Y = \{0, 1, 2, \dots\}$이고 $|n| = n$이라 합시다. 규칙은 $R(0, h) = 0$, $n \ge 1$이면 $R(n, h) = h(\lfloor n/2 \rfloor) + 1$입니다. $n \ge 1$이면 $\lfloor n/2 \rfloor < n$이므로 $h$가 그 수에서 정해져 있습니다. (4)에 의해 $\Phi(0) = 0$, $\Phi(n) = \Phi(\lfloor n/2 \rfloor) + 1$인 함수가 하나 있습니다. $n = 13$이면
$$
\begin{aligned}
\Phi(13) &= \Phi(6) + 1 = \Phi(3) + 2 \\
&= \Phi(1) + 3 = \Phi(0) + 4 = 4
\end{aligned}
$$
입니다. [[integer-logarithm|정수 로그]]의 (2)에 의해 $n \ge 1$이면 $\Phi(n) = L(n) + 1$입니다. $\Phi(1) = 1 = L(1) + 1$이고, $n \ge 2$에서는 양쪽 모두 $n$이 $\lfloor n/2 \rfloor$으로 갈 때 $1$ 줄기 때문입니다.
:::

:::counterexample[처음 상태에 따라 멈추지 않는 알고리즘]
$X = \mathbb{Z}$, $F = \{0\}$, $N(x) = x - 1$, $c(x) = 1$이라 합시다. $x_0 = 5$이면 $5, 4, 3, 2, 1, 0$으로 다섯 걸음에 멈춥니다. $x_0 = -1$이면 $-1, -2, -3, \dots$이고 $0$이 나오지 않으므로 멈추지 않습니다. 값 $x$ 자체는 걸음마다 줄지만 $0$ 이상이 아니어서 (1)의 $\mu$가 되지 못합니다.
:::

:::counterexample[줄어들지만 정수가 아닌 양]
$X$가 양의 실수 전체의 집합이고 $F = \emptyset$, $N(x) = x/2$라 합시다. $x$는 걸음마다 줄고 늘 $0$보다 크지만, 끝난 상태가 없으므로 어디에서 시작해도 멈추지 않습니다. (1)에서 $\mu$의 값이 정수라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[몫과 나머지 구하기에서 $a = 3$, $b = 5$이면 걸음 수와 멈춘 상태는 무엇입니까?]
처음 상태 $(0, 3)$에서 $3 < 5$이므로 이미 끝난 상태입니다. 걸음 수와 비용은 $0$이고 멈춘 상태는 $(0, 3)$, 곧 몫 $0$과 나머지 $3$입니다.
:::

:::check[(3)(ii)의 부등식만 있으면 멈춘다고 할 수 있습니까?]
없습니다. 비용 $c$가 늘 $0$이고 $\mu$가 상수함수이면 부등식은 $0 \le 0$으로 늘 성립하지만, $F = \emptyset$이면 멈추지 않습니다. 그래서 (3)은 멈춘다는 것을 가정으로 둡니다. 비용이 늘 $1$ 이상이면 사정이 다릅니다. 그때는 $\mu(N(x)) \le \mu(x) - c(x) < \mu(x)$이므로 (1)에 의해 멈춥니다.
:::
