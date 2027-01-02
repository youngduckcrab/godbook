---
title: 불 대수의 예
title_en: Examples of Boolean Algebras
aliases: [멱집합의 불 대수, 값마다 계산하는 불 대수, 부분 불 대수, 유한하거나 여집합이 유한한 부분집합, 30의 약수의 불 대수, Boolean algebra of sets, Boolean subalgebra, finite-cofinite algebra]
kind: theorem
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 집합의 부분집합 전체, 불 대수에 값을 갖는 함수 전체, 연산에 닫힌 부분집합은 모두 불 대수이다. 유한하거나 여집합이 유한한 부분집합들과 30의 양의 약수들이 그 보기이다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, injective-surjective-bijective, number-of-functions, binary-operation, finite-set, subset-of-finite-set, disjoint-union-count, divisibility, greatest-common-divisor, boolean-algebra]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.3절 예 Boolean Algebra of Sets, S133.xml:109–112, 예 Divisors of 30, S133.xml:114, 연습문제 4번, S133.xml:248, 8번, S133.xml:303; 13.4절 연습문제 7번, S134.xml:238–253, 8번, S134.xml:254–256; 13.5절 Finite Boolean Algebras as n-tuples of 0's and 1's, S135.xml:13–49"
    checked: original
    note: "첫째 예가 (1)이고 둘째 예가 (5)이다. 13.3절 연습문제 4번은 원소가 2개인 집합의 멱집합이 불 대수임을 증명하게 한다. 출처는 30의 약수의 순서 그림이 원소 3개인 집합의 부분집합들의 것과 같다는 것을 까닭으로 든다. 이 항목은 여덟 약수를 2, 3, 5의 집합의 부분집합과 짝지어 공리를 옮긴다. 연습문제 7번의 답은 (4)의 집합족이 세 연산에 닫혀 있다는 것을 증명 없이 적는다. 13.5절은 0과 1의 순서쌍과 길이 n인 열에 자리마다 계산하는 연산을 주어 불 대수를 얻는다((2)의 둘째 부분). 13.4절 연습문제 8번은 두 불 대수의 직곱이 불 대수임을 묻는데, (2)의 값마다 하는 계산과 같은 발상이다. 13.3절 연습문제 8번은 어떤 수의 약수들이 불 대수가 되는지를 묻는다. 반례 '12의 약수'는 그 물음의 한 경우이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/BooleanSubalgebra.lean:25–27 (structure BooleanSubalgebra), :127–128 (instBooleanAlgebraCoe)"
    checked: original
    note: "두 연산과 여원에 닫혀 있고 최소 원소를 갖는 부분집합을 부분 불 대수라 하고, 그것이 불 대수가 됨을 보인다. (3)은 0과 1을 모두 갖는다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
불 대수와 (B1)–(B5), 불 대수 $\{0, 1\}$은 [[boolean-algebra|불 대수]]의 것이다. 합집합, 교집합, 차집합은 [[set-operations|집합 연산]], 멱집합 $\mathscr{P}(X)$는 [[power-set|멱집합]], $I$에서 $B$로의 함수 전체의 집합 $B^I$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 다음이 성립한다.

1. (멱집합) $X$가 집합이면 $\mathscr{P}(X)$는 $S \vee T = S \cup T$, $S \wedge T = S \cap T$, $S' = X - S$와 $0 = \emptyset$, $1 = X$로 불 대수이다.
2. (값마다 계산하기) $B$가 불 대수이고 $I$가 집합이면 $B^I$는 다음 연산으로 불 대수이다. $f, g \in B^I$와 $i \in I$에 대하여
   $$
   \begin{aligned}
   (f \vee g)(i) &= f(i) \vee g(i), \\
   (f \wedge g)(i) &= f(i) \wedge g(i), \\
   (f')(i) &= f(i)'
   \end{aligned}
   $$
   이고, $0$은 모든 값이 $0$인 함수, $1$은 모든 값이 $1$인 함수이다. 정수 $n \ge 0$에 대하여 $\{0, 1\}^{\{1, \dots, n\}}$, 곧 $0$과 $1$로 된 길이 $n$인 열 전체의 집합을 $\{0, 1\}^n$으로 쓴다. 이것은 자리마다 계산하는 연산으로 불 대수이다.
3. (부분 불 대수) $B$가 불 대수이고 $C \subseteq B$라 하자. $C$가 $0$과 $1$을 원소로 갖고, 모든 $a, b \in C$에 대하여 $a \vee b$, $a \wedge b$, $a'$이 $C$에 속하면, $C$는 $B$의 연산을 $C$로 제한한 것과 $B$의 $0$, $1$로 불 대수이다. 이런 $C$를 $B$의 **부분 불 대수**(Boolean subalgebra)라 한다.
4. (유한하거나 여집합이 유한한 부분집합) $X$가 집합일 때, $S$와 $X - S$ 가운데 적어도 하나가 유한집합인 $S \subseteq X$ 전체의 집합을 $\mathrm{FC}(X)$로 쓰면 $\mathrm{FC}(X)$는 $\mathscr{P}(X)$의 부분 불 대수이다.
5. (30의 약수) $30$의 양의 [[divisibility|약수]] 전체의 집합을 $\operatorname{Div}(30)$으로 쓰면 $\operatorname{Div}(30) = \{1, 2, 3, 5, 6, 10, 15, 30\}$이다. $d, e \in \operatorname{Div}(30)$에 대하여 $d \vee e$를 $d$와 $e$를 모두 약수로 갖는 $\operatorname{Div}(30)$의 원소 가운데 가장 작은 것, $d \wedge e = \gcd(d, e)$([[greatest-common-divisor|최대공약수]]), $d' = 30 / d$로 정하고 불 대수의 $0$을 수 $1$, 불 대수의 $1$을 수 $30$으로 두면 $\operatorname{Div}(30)$은 불 대수이다. 또 $S \subseteq \{2, 3, 5\}$에 대하여 $S$의 원소를 모두 곱한 수($S = \emptyset$이면 $1$)를 $N_S$라 하면 다음이 성립한다.
   - (i) $S$에 $N_S$를 대응시키는 것은 $\mathscr{P}(\{2, 3, 5\})$에서 $\operatorname{Div}(30)$으로의 [[injective-surjective-bijective|전단사]]이다.
   - (ii) $S, T \subseteq \{2, 3, 5\}$일 때 $N_S \mid N_T$인 것은 정확히 $S \subseteq T$일 때이다.
   - (iii) $N_S \vee N_T = N_{S \cup T}$, $N_S \wedge N_T = N_{S \cap T}$, $(N_S)' = N_{\{2, 3, 5\} - S}$이다.
:::

:::english
The following hold, where (B1)–(B5) are the axioms of a Boolean algebra and $B^I$ is the set of all functions from $I$ to $B$.

1. (power sets) If $X$ is a set, then $\mathscr{P}(X)$ is a Boolean algebra with $S \vee T = S \cup T$, $S \wedge T = S \cap T$, $S' = X - S$, $0 = \emptyset$ and $1 = X$.
2. (computing value by value) If $B$ is a Boolean algebra and $I$ is a set, then $B^I$ is a Boolean algebra under the following operations. For $f, g \in B^I$ and $i \in I$,
   $$
   \begin{aligned}
   (f \vee g)(i) &= f(i) \vee g(i), \\
   (f \wedge g)(i) &= f(i) \wedge g(i), \\
   (f')(i) &= f(i)',
   \end{aligned}
   $$
   where $0$ is the function all of whose values are $0$ and $1$ is the function all of whose values are $1$. For an integer $n \ge 0$ we write $\{0, 1\}^n$ for $\{0, 1\}^{\{1, \dots, n\}}$, the set of all sequences of length $n$ of $0$s and $1$s. It is a Boolean algebra under the operations computed in each position.
3. (Boolean subalgebras) Let $B$ be a Boolean algebra and $C \subseteq B$. If $C$ contains $0$ and $1$, and $a \vee b$, $a \wedge b$ and $a'$ belong to $C$ for all $a, b \in C$, then $C$ is a Boolean algebra under the restrictions of the operations of $B$ and with the $0$ and $1$ of $B$. Such a $C$ is called a **Boolean subalgebra** of $B$.
4. (finite and cofinite subsets) For a set $X$, let $\mathrm{FC}(X)$ be the set of all $S \subseteq X$ such that at least one of $S$ and $X - S$ is finite. Then $\mathrm{FC}(X)$ is a Boolean subalgebra of $\mathscr{P}(X)$.
5. (divisors of 30) Write $\operatorname{Div}(30)$ for the set of positive divisors of $30$; then $\operatorname{Div}(30) = \{1, 2, 3, 5, 6, 10, 15, 30\}$. For $d, e \in \operatorname{Div}(30)$ let $d \vee e$ be the smallest element of $\operatorname{Div}(30)$ having both $d$ and $e$ as divisors, let $d \wedge e = \gcd(d, e)$ and $d' = 30 / d$, and let the $0$ of the Boolean algebra be the number $1$ and its $1$ be the number $30$. Then $\operatorname{Div}(30)$ is a Boolean algebra. Moreover, for $S \subseteq \{2, 3, 5\}$ let $N_S$ be the product of all elements of $S$ (with $N_S = 1$ if $S = \emptyset$). Then:
   - (i) assigning $N_S$ to $S$ is a bijection from $\mathscr{P}(\{2, 3, 5\})$ to $\operatorname{Div}(30)$;
   - (ii) for $S, T \subseteq \{2, 3, 5\}$, $N_S \mid N_T$ precisely when $S \subseteq T$;
   - (iii) $N_S \vee N_T = N_{S \cup T}$, $N_S \wedge N_T = N_{S \cap T}$ and $(N_S)' = N_{\{2, 3, 5\} - S}$.
:::

## 직관

가장 낯익은 예는 집합입니다. $X = \{1, 2, 3\}$의 부분집합 $\{1, 2\}$와 $\{2, 3\}$을 합하면 $\{1, 2, 3\}$, 겹치면 $\{2\}$이고, $\{1, 2\}$의 여원은 남은 $\{3\}$입니다. 여기서 $0$의 구실은 공집합이, $1$의 구실은 $X$ 전체가 합니다.

$\{0, 1\}^3$의 원소는 $110$처럼 적는 길이 $3$인 열이고, 계산은 자리마다 따로 합니다. $110 \vee 011 = 111$, $110 \wedge 011 = 010$, $110' = 001$입니다. 앞 문단의 집합 계산과 모양이 같습니다. $i$번째 자리의 $1$을 "$i$가 들어 있다"로 읽으면 두 계산은 같은 것입니다.

30의 약수도 그렇습니다. 30은 $2 \cdot 3 \cdot 5$이므로 약수는 $2$, $3$, $5$ 가운데 무엇을 곱할지로 정해집니다. 그래서 약수를 고르는 일은 $\{2, 3, 5\}$의 부분집합을 고르는 일이고, $\vee$는 낯익은 [[least-common-multiple|최소공배수]], $\wedge$는 최대공약수입니다.

(3)이 쉬운 까닭은 공리의 꼴에 있습니다. 공리는 모두 "모든 원소에서 이 등식이 성립한다"는 말이어서, 원소를 줄여도 그대로 물려받습니다. 확인할 것은 계산한 값이 밖으로 나가지 않는다는 것뿐입니다.

## 증명

:::idea
(1)은 원소 하나가 어디에 드는지를 "또는, 그리고, 아니다"로 적어 확인합니다. (2)는 값 하나하나가 $B$의 공리이고, (3)은 공리가 모두 등식이라 물려받습니다. (4)는 합집합과 여집합만 보고, (5)는 $\{2, 3, 5\}$의 부분집합의 계산을 약수로 옮깁니다.
:::

:::hint
(4)에서 $S \cap T$는 따로 볼 필요가 없습니다. $S \cap T = X - ((X - S) \cup (X - T))$입니다.
:::

:::hint
(5)에서는 (ii)를 먼저 보이세요. 그러면 최대공약수와 "두 수를 모두 약수로 갖는 가장 작은 수"를 부분집합의 말로 바꿀 수 있습니다.
:::

:::proof
**(1)의 증명.** $S, T, U \subseteq X$라 하자. $S \cup T$, $S \cap T$, $X - S$는 $X$의 부분집합이고, $\emptyset \subseteq X$([[empty-set-is-subset|공집합은 모든 집합의 부분집합]])이며 $X \subseteq X$이므로 연산과 $0$, $1$이 정해진다. 두 집합이 같음을 보이려면 $x \in X$가 한쪽에 속하는 것이 정확히 다른 쪽에 속할 때임을 보이면 된다.

(B1) "$x \in S$ 또는 $x \in T$"와 "$x \in T$ 또는 $x \in S$"는 같은 조건이고, "그리고"도 그렇다.

(B2) $x$가 $(S \cup T) \cup U$에 속하는 것과 $S \cup (T \cup U)$에 속하는 것은 모두 $S$, $T$, $U$ 가운데 적어도 하나에 속하는 것이다. $x$가 $(S \cap T) \cap U$에 속하는 것과 $S \cap (T \cap U)$에 속하는 것은 모두 셋 다에 속하는 것이다.

(B3) $x \in S$인 경우, $x \in S \cap (T \cup U)$와 $x \in (S \cap T) \cup (S \cap U)$는 모두 "$x \in T$ 또는 $x \in U$"와 같은 조건이고, $S \cup (T \cap U)$와 $(S \cup T) \cap (S \cup U)$는 모두 $x$를 원소로 갖는다. $x \notin S$인 경우, $x$는 $S \cap (T \cup U)$에도 $(S \cap T) \cup (S \cap U)$에도 속하지 않고, $x \in S \cup (T \cap U)$와 $x \in (S \cup T) \cap (S \cup U)$는 모두 "$x \in T$ 그리고 $x \in U$"와 같은 조건이다.

(B4) $\emptyset$에는 원소가 없으므로 $S \cup \emptyset = S$이고, $S \subseteq X$이므로 $S \cap X = S$이다.

(B5) $x \in X$는 $S$에 속하거나 속하지 않으므로 $S \cup (X - S) = X$이고, $S$에 속하면서 속하지 않을 수는 없으므로 $S \cap (X - S) = \emptyset$이다.

**(2)의 증명.** $f, g \in B^I$이면 식이 정한 $f \vee g$, $f \wedge g$, $f'$은 $i \in I$마다 $B$의 원소 하나를 주므로 $B^I$의 원소이다. 정의역이 같은 두 함수는 모든 $i \in I$에서 값이 같으면 같다([[function|함수]]). (B1)–(B5)의 각 등식에서 양쪽 함수의 $i$에서의 값은 $f(i)$, $g(i)$, $h(i)$를 $B$의 같은 등식에 넣은 양쪽이므로, $B$의 공리에 의해 같다. 예컨대
$$
\begin{aligned}
&\bigl(f \wedge (g \vee h)\bigr)(i) \\
&\quad = f(i) \wedge \bigl(g(i) \vee h(i)\bigr) \\
&\quad = \bigl(f(i) \wedge g(i)\bigr) \vee \bigl(f(i) \wedge h(i)\bigr) \\
&\quad = \bigl((f \wedge g) \vee (f \wedge h)\bigr)(i)
\end{aligned}
$$
이다. $\{0, 1\}^n$은 $B = \{0, 1\}$, $I = \{1, \dots, n\}$인 경우이다([[boolean-algebra|불 대수]]의 (1)).

**(3)의 증명.** 가정에 의해 $C$는 $\vee$와 $\wedge$에 닫혀 있으므로 두 연산을 $C$로 제한한 것은 $C$ 위의 이항연산이고([[binary-operation|이항연산]]의 (3)), $a \in C$에 $a'$을 대응시키는 것은 $C$에서 $C$로의 함수이다. (B1)–(B5)는 모두 "모든 $a, b, c \in B$에 대하여" 성립하는 등식이고, 제한한 연산의 값은 $B$에서의 값과 같으므로 $C$의 원소에 대해서도 성립한다.

**(4)의 증명.** $\emptyset$은 유한집합이므로([[finite-set|유한집합과 원소의 개수]]의 (F2)) $\emptyset \in \mathrm{FC}(X)$이고, $X - X = \emptyset$이므로 $X \in \mathrm{FC}(X)$이다. $S, T \in \mathrm{FC}(X)$라 하자.

여집합: $X - (X - S) = S$이므로 $X - S$에 대한 조건은 $S$에 대한 조건의 두 부분을 맞바꾼 것이다. 따라서 $X - S \in \mathrm{FC}(X)$이다.

합집합: $S$와 $T$가 모두 유한집합이면 $S \cup T$는 유한집합이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)). 둘 가운데 하나가 유한집합이 아니면, 그것을 $V$라 할 때 $X - V$가 유한집합이고 $X - (S \cup T) \subseteq X - V$이므로 $X - (S \cup T)$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 어느 경우든 $S \cup T \in \mathrm{FC}(X)$이다.

교집합: $x \in X$가 $S \cap T$에 속하지 않는 것은 정확히 $x \in X - S$이거나 $x \in X - T$일 때이므로 $S \cap T = X - ((X - S) \cup (X - T))$이다. 앞의 두 결과에 의해 $S \cap T \in \mathrm{FC}(X)$이다.

따라서 (1)과 (3)에 의해 $\mathrm{FC}(X)$는 $\mathscr{P}(X)$의 부분 불 대수이다.

**(5)의 증명.** $30$의 양의 약수는 $1$ 이상 $30$ 이하이고, 이 수들을 하나씩 나누어 보면 약수는 $1, 2, 3, 5, 6, 10, 15, 30$이다. $S \subseteq \{2, 3, 5\}$마다 $N_S$와, $2, 3, 5$ 가운데 $N_S$의 약수인 것을 적으면 다음과 같다.

| $S$ | $N_S$ | $2, 3, 5$ 가운데 $N_S$의 약수 |
|---|---|---|
| $\emptyset$ | $1$ | 없음 |
| $\{2\}$ | $2$ | $2$ |
| $\{3\}$ | $3$ | $3$ |
| $\{5\}$ | $5$ | $5$ |
| $\{2, 3\}$ | $6$ | $2, 3$ |
| $\{2, 5\}$ | $10$ | $2, 5$ |
| $\{3, 5\}$ | $15$ | $3, 5$ |
| $\{2, 3, 5\}$ | $30$ | $2, 3, 5$ |

(i) 둘째 열에 $\operatorname{Div}(30)$의 원소가 한 번씩 나오므로 $S$에 $N_S$를 대응시키는 것은 전단사이다.

(ii) $S \subseteq T$이면 $T$의 원소의 곱은 $S$의 원소의 곱과 $T - S$의 원소의 곱의 곱이므로 $N_T = N_S N_{T - S}$이고 $N_S \mid N_T$이다. 거꾸로 $N_S \mid N_T$라 하고 $p \in S$라 하자. 표에 의해 $p \mid N_S$이므로 $N_S = pk$, $N_T = N_S l$인 정수 $k$, $l$이 있고 $N_T = p(kl)$이다. 따라서 $p \mid N_T$이고, 표에 의해 $2, 3, 5$ 가운데 $N_T$의 약수인 것은 $T$의 원소이므로 $p \in T$이다. 그러므로 $S \subseteq T$이다.

(iii) 양의 정수 $u$, $v$에 대하여 $u \mid v$이면 $v = uw$인 정수 $w$는 $1$ 이상이므로 $u \le v$이다. 이것과 (ii)를 쓴다.

$\vee$: $\operatorname{Div}(30)$의 원소는 $N_U$($U \subseteq \{2, 3, 5\}$) 꼴이고, $N_S \mid N_U$이고 $N_T \mid N_U$인 것은 정확히 $S \subseteq U$이고 $T \subseteq U$일 때, 곧 $S \cup T \subseteq U$일 때이다. $U = S \cup T$는 이 조건을 만족하고, 조건을 만족하는 $U$마다 $N_{S \cup T} \mid N_U$라 $N_{S \cup T} \le N_U$이다. 따라서 가장 작은 것은 $N_{S \cup T}$이다.

$\wedge$: $g = \gcd(N_S, N_T)$는 $1$ 이상이고 $N_S$를 나누며 $N_S \mid 30$이므로 $g \in \operatorname{Div}(30)$이다. $g = N_U$라 하면 $U \subseteq S$이고 $U \subseteq T$이므로 $U \subseteq S \cap T$이고, $g \mid N_{S \cap T}$라 $g \le N_{S \cap T}$이다. 한편 $N_{S \cap T}$는 $N_S$와 $N_T$의 공약수이므로 $N_{S \cap T} \le g$이다. 따라서 $g = N_{S \cap T}$이다.

여원: $S$와 $\{2, 3, 5\} - S$는 겹치지 않고 합치면 $\{2, 3, 5\}$이므로 $N_S N_{\{2, 3, 5\} - S} = 30$이다. 따라서 $30 / N_S = N_{\{2, 3, 5\} - S}$이다.

불 대수가 되는 것: (iii)과 $N_\emptyset = 1$, $N_{\{2, 3, 5\}} = 30$에 의해, $\operatorname{Div}(30)$에서 $N_S$, $N_T$, $N_U$로 계산한 (B1)–(B5)의 양쪽은 $\mathscr{P}(\{2, 3, 5\})$에서 $S$, $T$, $U$로 계산한 양쪽 집합을 $V$, $W$라 할 때 $N_V$와 $N_W$이다. (1)에 의해 $V = W$이므로 $N_V = N_W$이다. (i)에 의해 $\operatorname{Div}(30)$의 모든 원소가 $N_S$ 꼴이므로 (B1)–(B5)가 모두 성립한다.
:::

## 예시와 반례

:::example[30의 약수에서 계산하기]
$6$과 $10$을 봅시다. $6 = N_{\{2, 3\}}$이고 $10 = N_{\{2, 5\}}$입니다.

- $6 \vee 10 = N_{\{2, 3, 5\}} = 30$입니다. $6$과 $10$을 모두 약수로 갖는 30의 약수는 $30$뿐입니다.
- $6 \wedge 10 = N_{\{2\}} = 2$입니다.
- $6' = 30 / 6 = 5$이고, 실제로 $6 \vee 5 = 30$, $6 \wedge 5 = 1$입니다. 불 대수의 $1$과 $0$이 각각 수 $30$과 $1$이므로 이것이 (B5)입니다.
:::

:::example[유한하지도 여집합이 유한하지도 않은 부분집합]
$\mathbb{N}$의 부분집합 $\{1, 2, 3\}$과 $\mathbb{N} - \{5\}$는 $\mathrm{FC}(\mathbb{N})$의 원소입니다. 두 집합의 합집합은 $\mathbb{N} - \{5\}$, 교집합은 $\{1, 2, 3\}$이고 모두 $\mathrm{FC}(\mathbb{N})$의 원소입니다. 짝수인 자연수 전체의 집합은 유한집합이 아니고, 그 여집합인 홀수 전체의 집합도 유한집합이 아니므로 $\mathrm{FC}(\mathbb{N})$의 원소가 아닙니다. 그래서 $\mathrm{FC}(\mathbb{N})$은 $\mathscr{P}(\mathbb{N})$보다 작습니다.
:::

:::counterexample[12의 약수]
$12$의 양의 약수 $1, 2, 3, 4, 6, 12$에 최소공배수와 최대공약수를 연산으로 주고 $1$을 불 대수의 $0$, $12$를 불 대수의 $1$로 두면 $2$의 여원이 없습니다. $2$와의 최대공약수가 $1$인 약수는 $1$과 $3$뿐인데, $2$와의 최소공배수는 각각 $2$와 $6$이어서 $12$가 되지 않습니다. 따라서 여원을 어떻게 정해도 (B5)가 성립하지 않습니다.
:::

## 확인 질문

:::check[부분집합 전체가 아닌 {∅, {1}, {1, 2}} 는 {1, 2} 의 멱집합의 부분 불 대수인가?]
아닙니다. $\emptyset$과 $\{1, 2\}$를 갖고 합집합과 교집합에도 닫혀 있지만, $\{1\}$의 여원 $\{1, 2\} - \{1\} = \{2\}$가 들어 있지 않습니다.
:::

:::check[열 1010 과 0110 에 ∨, ∧ 와 여원을 계산하라.]
불 대수 $\{0, 1\}^4$에서 자리마다 계산합니다. $1010 \vee 0110 = 1110$, $1010 \wedge 0110 = 0010$이고 $1010' = 0101$, $0110' = 1001$입니다.
:::

:::check[X 가 공집합이면 (1)의 불 대수는 무엇인가?]
$\emptyset$의 부분집합은 $\emptyset$뿐이므로 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 $0 = 1 = \emptyset$입니다. 원소가 하나인 불 대수입니다. 길이 $0$인 열은 하나뿐이므로 $\{0, 1\}^0$도 원소가 하나인 불 대수입니다.
:::
