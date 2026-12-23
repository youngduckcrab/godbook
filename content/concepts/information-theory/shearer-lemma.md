---
title: 시어러 보조정리
title_en: Shearer's Lemma
aliases: [시어러의 보조정리, 시어러 부등식, 한의 부등식, Shearer's lemma, Shearer's inequality, Han's inequality]
kind: theorem
field: information-theory
msc: ["94A17", "05A20"]
level: undergrad
summary: 번호 1, …, n 의 부분집합 여럿이 번호마다 적어도 k 번씩 덮으면, 그 부분집합으로 묶은 함수들의 엔트로피의 합은 전체 결합 엔트로피의 k 배 이상이다. 준가법성을 넓힌 부등식이고, 조건부 꼴과 번호를 하나씩 뺀 경우인 한(Han)의 부등식을 함께 적는다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, number-of-functions, adding-or-removing-an-element, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, sum-over-a-finite-set, discrete-probability-space, joint-and-conditional-entropy, chain-rule-for-entropy, conditional-mutual-information]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "2.5절 Shearer's lemma, Lemma 2.8 (p.5)과 그 뒤의 문단 (p.6); 2.8절의 증명 (p.8–9); 2.9절 Lemma 2.15 (p.9)"
    checked: original
    note: "(1)이 Lemma 2.8, (2)가 Lemma 2.15 이고 (3)은 출처가 Lemma 2.8 의 특별한 경우로 든 한(Han)의 부등식이다. F_j 를 원소 하나씩으로 두면 준가법성이 된다는 직관의 말도 출처의 그 문단에 있다. 출처는 부등식을 t 로 나눈 꼴로 적는다. 증명은 2.8절의 것과 같은 방법, 곧 연쇄 법칙과 조건 떼기이다. 출처는 이 증명을 Radhakrishnan 과 Llewellyn 의 것으로 적는다. 조건부 꼴의 증명은 출처가 Exercise 2.17 로 남긴다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:1686–1857 (Section Han_inequality), 1840 (han)"
    checked: original
    note: "1840행이 (3)이다. 출처는 유한집합 위의 분포에서 길이 n 인 열을 뽑는 꼴로 진술하고, 연쇄 법칙과 조건을 늘리면 조건부 엔트로피가 커지지 않는다는 것(1690행)으로 직접 증명한다. 이 항목은 (3)을 (1)의 특별한 경우로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
결합 엔트로피와 조건부 엔트로피, 번호로 묶은 함수 $X_F$, $\operatorname{H}(X_1, \dots, X_n)$은 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이다. $F = \emptyset$이면 $X_F$는 값이 하나뿐인 함수이고 $\operatorname{H}(X_{\emptyset}) = 0$이다. 원소의 개수는 실수로도 본다.

$(\Omega, m)$은 이산 확률공간이다. $n$은 자연수이고 $W$, $U$는 집합이며, $1 \le i \le n$인 정수 $i$마다 $X_i : \Omega \to W$는 값 전체의 집합이 유한집합인 함수이고 $Z : \Omega \to U$도 그런 함수이다. $r$는 자연수이고 $k$는 $0$ 이상인 정수이며, $F_1, \dots, F_r$는 $\{1, \dots, n\}$의 부분집합의 길이 $r$인 열이다. 같은 부분집합이 여러 번 나와도 되고 공집합이 있어도 된다. 모든 $i \in \{1, \dots, n\}$에서
$$
|\{j \in \{1, \dots, r\} : i \in F_j\}| \ge k
$$
라고 하자. 곧 번호마다 적어도 $k$개의 $F_j$에 든다.

1. (시어러 보조정리)
   $$
   k \operatorname{H}(X_1, \dots, X_n) \le \sum_{j=1}^{r} \operatorname{H}(X_{F_j})
   $$
   이다.
2. (조건부 꼴) $I = \{1, \dots, n\}$으로 쓰면
   $$
   k \operatorname{H}(X_I \mid Z) \le \sum_{j=1}^{r} \operatorname{H}(X_{F_j} \mid Z)
   $$
   이다.
3. (한(Han)의 부등식) $i \in I$마다 $I_i = I - \{i\}$로 두면
   $$
   \begin{aligned}
   &(n - 1) \operatorname{H}(X_1, \dots, X_n) \\
   &\quad \le \sum_{i=1}^{n} \operatorname{H}(X_{I_i})
   \end{aligned}
   $$
   이다.
:::

:::english
Joint and conditional entropy, the grouped functions $X_F$ and $\operatorname{H}(X_1, \dots, X_n)$ are as in the linked entry. If $F = \emptyset$, then $X_F$ is a function with only one value and $\operatorname{H}(X_{\emptyset}) = 0$. Numbers of elements are also regarded as real numbers.

$(\Omega, m)$ is a discrete probability space. $n$ is a natural number, $W$ and $U$ are sets, $X_i : \Omega \to W$ is a function with a finite set of values for each integer $i$ with $1 \le i \le n$, and so is $Z : \Omega \to U$. $r$ is a natural number, $k$ is a nonnegative integer, and $F_1, \dots, F_r$ is a sequence of length $r$ of subsets of $\{1, \dots, n\}$; repetitions and the empty set are allowed. Suppose that $|\{j \in \{1, \dots, r\} : i \in F_j\}| \ge k$ for every $i \in \{1, \dots, n\}$; that is, every index lies in at least $k$ of the $F_j$.

1. (Shearer's lemma) $k \operatorname{H}(X_1, \dots, X_n) \le \sum_{j=1}^{r} \operatorname{H}(X_{F_j})$.
2. (Conditional form) Writing $I = \{1, \dots, n\}$, we have $k \operatorname{H}(X_I \mid Z) \le \sum_{j=1}^{r} \operatorname{H}(X_{F_j} \mid Z)$.
3. (Han's inequality) Put $I_i = I - \{i\}$ for $i \in I$. Then $(n - 1) \operatorname{H}(X_1, \dots, X_n) \le \sum_{i=1}^{n} \operatorname{H}(X_{I_i})$.
:::

## 직관

전체 $X_1, \dots, X_n$을 한꺼번에 볼 수는 없고 번호의 묶음 $F_j$로 나눈 부분들만 볼 수 있다고 합시다. 부분들의 엔트로피를 모두 더하면 전체의 엔트로피를 얼마나 덮을까요? 번호마다 $k$번 이상 나온다면 전체를 적어도 $k$번 덮는다는 것이 (1)의 답입니다.

$F_j = \{j\}$로 두고 $r = n$, $k = 1$로 하면 [[conditioning-reduces-entropy|준가법성]] $\operatorname{H}(X_1, \dots, X_n) \le \sum \operatorname{H}(X_i)$가 됩니다. 묶음이 겹치도록 고르면 이보다 많은 것을 알 수 있습니다.

까닭은 연쇄 법칙에 있습니다. 전체의 엔트로피는 번호 순서대로 하나씩 새로 알게 되는 양의 합입니다. 묶음 $F_j$만 볼 때에도 순서대로 하나씩 새로 알게 되는 양을 더하는데, $i$번째를 볼 차례에 이미 본 것이 전체를 볼 때보다 적습니다. 그래서 $i$가 새로 주는 양은 묶음에서 볼 때가 더 크거나 같습니다.

## 증명

:::idea
$F_j$의 엔트로피를 연쇄 법칙으로 편 뒤, 조건에 있는 함수를 "앞 번호 전부"로 늘린다. 조건을 늘리면 조건부 엔트로피는 커지지 않으므로 아래에서 누르는 부등식이 된다.
:::

:::hint
$X_{F_j}$를 펼 때 $i \in F_j$의 항의 조건에 나오는 번호들은 $\{1, \dots, i - 1\}$의 부분집합이다.
:::

:::proof
**(2)의 증명.** $i \in I$마다 $I_{<i} = \{1, \dots, i - 1\}$이라 하고 $c_i = \operatorname{H}(X_i \mid X_{I_{<i}}, Z)$로 두자. $c_i \ge 0$이다([[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (3)). [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (3)에 의해
$$
\operatorname{H}(X_I \mid Z) = \sum_{i \in I} c_i
$$
이다.

$1 \le j \le r$이고 $i \in F_j$라 하고 $G = \{l \in F_j : l < i\}$로 두자. $G \subseteq I_{<i}$이고, 함수 $(X_G, Z)$는 $(X_{I_{<i}}, Z)$에 "$(g, z)$를 $(g|_G, z)$로 보내는 함수"를 합성한 것이다. [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 (4)의 (ii)에 의해
$$
c_i \le \operatorname{H}(X_i \mid X_G, Z)
$$
이다. $i \in F_j$에 걸쳐 더하고 연쇄 법칙의 (3)을 $F_j$에 쓰면
$$
\sum_{i \in F_j} c_i \le \operatorname{H}(X_{F_j} \mid Z)
$$
이다. $F_j = \emptyset$이면 양쪽이 $0$이다.

이제 $j$에 대해 더한다. $i \in F_j$이면 $u(i, j) = 1$, $i \notin F_j$이면 $u(i, j) = 0$이라 하면, 합의 순서를 바꾸어([[sum-over-a-finite-set|유한집합 위의 합]]의 (7))
$$
\begin{aligned}
&\sum_{j=1}^{r} \operatorname{H}(X_{F_j} \mid Z) \ge \sum_{j=1}^{r} \sum_{i \in I} u(i, j)\,c_i \\
&\quad = \sum_{i \in I} \Bigl( \sum_{j=1}^{r} u(i, j) \Bigr) c_i
\end{aligned}
$$
이다. 괄호 안의 합은 $i \in F_j$인 $j$의 개수이므로 $k$ 이상이고 $c_i \ge 0$이다. 따라서 오른쪽은 $k \sum_{i \in I} c_i = k \operatorname{H}(X_I \mid Z)$ 이상이다.

**(1)의 증명.** (2)를 $Z$가 상수인 함수일 때 쓴다. 이때 결합 엔트로피와 조건부 엔트로피의 (6)에 의해 조건 $Z$를 떼어도 값이 같다.

**(3)의 증명.** $r = n$, $F_i = I_i$로 (1)을 쓴다. $i \in I$가 드는 $I_l$은 $l \ne i$인 것들이므로 정확히 $n - 1$개이다. $n = 1$이면 $I_1 = \emptyset$이고 양변이 $0$이다.
:::

## 예시와 반례

:::example[세 함수를 둘씩 묶을 때]
$n = 3$이고 묶음이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이면 번호마다 두 번 나오므로
$$
\begin{aligned}
&2\operatorname{H}(X_1, X_2, X_3) \le \operatorname{H}(X_1, X_2) \\
&\quad + \operatorname{H}(X_1, X_3) + \operatorname{H}(X_2, X_3)
\end{aligned}
$$
입니다. 서로 독립인 공정한 동전 셋이면 양변이 모두 $6\ln 2$입니다. 셋이 모두 같은 동전이면 왼쪽은 $2\ln 2$, 오른쪽은 $3\ln 2$입니다.
:::

:::example[둘이 셋째를 정할 때]
$X_1$, $X_2$가 독립인 공정한 동전이고 $X_3$은 $X_1 + X_2$가 짝수이면 $0$, 홀수이면 $1$이라 합시다. 전체의 엔트로피도, 둘씩 묶은 것의 엔트로피도 모두 $2\ln 2$입니다. 앞의 부등식은 $4\ln 2 \le 6\ln 2$가 됩니다. 어느 둘만 보아도 전체를 아는 경우이므로 둘씩 본 것의 합이 크게 남습니다.
:::

:::counterexample[번호 하나가 모자라게 덮인 경우]
$n = 2$, $r = 2$이고 $F_1 = \{1, 2\}$, $F_2 = \{1\}$이라 합시다. 번호 $1$은 두 번, $2$는 한 번 나옵니다. $X_1$이 상수이고 $X_2$가 공정한 동전이면 $\operatorname{H}(X_{F_1}) + \operatorname{H}(X_{F_2}) = \ln 2$이고 $2\operatorname{H}(X_1, X_2) = 2\ln 2$입니다. $k = 2$로 쓴 부등식은 성립하지 않습니다. 가정에 쓰는 $k$는 가장 적게 나오는 번호의 횟수를 넘을 수 없습니다.
:::

## 확인 질문

:::check[$F_j$ 가운데 공집합이 있으면 부등식은 어떻게 되는가?]
공집합은 어떤 번호도 덮지 않고 $\operatorname{H}(X_{\emptyset}) = 0$이므로 가정에도 양변에도 아무 영향이 없습니다. 다만 모든 $F_j$가 공집합이면 $k = 0$이어야 하고 부등식은 $0 \le 0$이 됩니다.
:::

:::check[증명에서 조건을 $X_G$에서 $X_{\{1, \dots, i-1\}}$로 늘릴 때 부등호의 방향은 왜 원하는 쪽인가?]
조건을 더 걸면 조건부 엔트로피는 커지지 않으므로, 앞 번호를 모두 조건으로 건 $c_i$가 더 작거나 같습니다. 따라서 $F_j$의 엔트로피는 $i \in F_j$에 걸친 $c_i$의 합 이상입니다. 우리가 원하는 것은 $F_j$의 엔트로피를 아래에서 누르는 것입니다.
:::
