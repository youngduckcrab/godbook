---
title: 자료 처리 부등식
title_en: The Data Processing Inequality
aliases: [데이터 처리 부등식, 정보 처리 부등식, data processing inequality, information processing inequality]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: Y 가 주어지면 X 와 Z 사이에 남는 상호정보량이 없을 때, X 와 Z 의 상호정보량은 X 와 Y 의 것보다도 Y 와 Z 의 것보다도 크지 않다. 특히 받은 자료를 함수로 가공해도 X 에 대한 정보는 늘지 않는다. 앞 단계의 값만 보고 다음 단계의 값을 정할 때 가정이 성립한다는 것도 보인다.
requires: [set, cartesian-product, function, function-composition, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, entropy-of-a-finite-distribution, binary-entropy-function, joint-and-conditional-entropy, chain-rule-for-entropy, mutual-information, conditional-mutual-information]
proof: full
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:1575 (markov_chain 의 정의), 1581 (markov_cond_mutual_info), 1629 (data_processing_inequality), 1651 (markov_chain_order)"
    checked: original
    note: "출처는 결합확률이 (3)의 (i)과 같은 곱으로 나뉜다는 것을 가정으로 두고, 거기서 조건부 상호정보량이 0 임을 1581행에서 얻은 뒤 상호정보량의 연쇄 법칙을 두 가지로 편다. 이 항목의 (1)의 증명과 같은 방법이다. 1651행은 그 가정이 X 와 Z 의 자리를 맞바꾸어도 성립한다는 것이고, (1)의 둘째 부등식에 쓰는 대칭과 같은 내용이다. 이 항목은 조건부 상호정보량이 0 이라는 것을 가정으로 두고, 등호 조건을 함께 적는다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:1145 (mutual_comp_le), 1156 (mutual_comp_comp_le)"
    checked: original
    note: "1145행은 한쪽만, 1156행은 양쪽 모두 함수를 합성한 꼴의 (2)의 부등식이다. 출처는 조건을 함수로 가공하면 조건부 엔트로피가 줄지 않는다는 것에서 얻는다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.4절, 식 (2.42)와 그 뒤의 문장 (p.9–10)"
    checked: original
    note: "출처가 상호정보량의 단조성이라 부르는 것, 곧 둘째 자리에 함수를 하나 더 붙이면 상호정보량이 줄지 않는다는 부등식이다. (1)의 증명은 이 부등식의 차를 등식으로 적은 것을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
결합 엔트로피와 조건부 엔트로피는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이고, $\operatorname{I}(X; Y)$는 [[mutual-information|상호정보량]]의 것이며, $\operatorname{I}(X; Z \mid Y)$는 [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 것이다. "따른다"와 합성 $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, $\operatorname{PM}(A)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$, $U$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$는 값 전체의 집합이 유한집합인 함수이다. $P(X = x, Y = y, Z = z)$는 세 사건 $\{X = x\}$, $\{Y = y\}$, $\{Z = z\}$의 교집합의 확률이다.

1. (자료 처리 부등식) $\operatorname{I}(X; Z \mid Y) = 0$이라 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{I}(X; Y) - \operatorname{I}(X; Z) \\
   &\quad = \operatorname{I}(X; Y \mid Z), \\
   &\operatorname{I}(Y; Z) - \operatorname{I}(X; Z) \\
   &\quad = \operatorname{I}(Y; Z \mid X)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{I}(X; Z) \le \operatorname{I}(X; Y)$이고, 등호가 성립하는 것은 정확히 $\operatorname{I}(X; Y \mid Z) = 0$일 때이다. 또 $\operatorname{I}(X; Z) \le \operatorname{I}(Y; Z)$이고, 등호가 성립하는 것은 정확히 $\operatorname{I}(Y; Z \mid X) = 0$일 때이다.
2. (함수로 가공하기) $T'$이 집합이고 $\psi : T \to T'$이 함수이면 $\operatorname{I}(X; \psi(Y) \mid Y) = 0$이고 $\operatorname{I}(X; \psi(Y)) \le \operatorname{I}(X; Y)$이다. 등호가 성립하는 것은 정확히 $\operatorname{I}(X; Y \mid \psi(Y)) = 0$일 때이다. $S'$도 집합이고 $\varphi : S \to S'$이 함수이면
   $$
   \operatorname{I}(\varphi(X); \psi(Y)) \le \operatorname{I}(X; Y)
   $$
   이다.
3. (가정이 성립하는 경우) $S_0 \subseteq S$, $T_0 \subseteq T$, $U_0 \subseteq U$가 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(S_0)$이며, 함수 $V : T_0 \times U_0 \to \mathbb{R}$가 있어 모든 $y \in T_0$에서 $V(y, \cdot) \in \operatorname{PM}(U_0)$라 하자. 여기서 $V(y, \cdot)$는 $z$에서의 값이 $V(y, z)$인 함수이다.
   - (i) (두 번 거치기) 함수 $V_1 : S_0 \times T_0 \to \mathbb{R}$가 있어 모든 $x \in S_0$에서 $V_1(x, \cdot) \in \operatorname{PM}(T_0)$이고, 모든 $x \in S_0$, $y \in T_0$, $z \in U_0$에서
     $$
     \begin{aligned}
     &P(X = x, Y = y, Z = z) \\
     &\quad = p(x)\,V_1(x, y)\,V(y, z)
     \end{aligned}
     $$
     이면 $\operatorname{I}(X; Z \mid Y) = 0$이다.
   - (ii) (함수로 바꾸어 보내기) $f : S \to T$가 $f(S_0) \subseteq T_0$인 함수이고, 모든 $x \in S_0$, $z \in U_0$에서 $P(X = x, Z = z) = p(x)\,V(f(x), z)$라 하자. $y \in T_0$마다
     $$
     p_f(y) = \sum_{x \in S_0,\ f(x) = y} p(x)
     $$
     로 두면 $p_f \in \operatorname{PM}(T_0)$이고, 모든 $y \in T_0$, $z \in U_0$에서 $P(f(X) = y, Z = z) = p_f(y)\,V(y, z)$이며
     $$
     \begin{aligned}
     &\operatorname{I}(X; Z \mid f(X)) = 0, \\
     &\operatorname{I}(X; Z) = \operatorname{I}(f(X); Z)
     \end{aligned}
     $$
     이다. $f$는 단사가 아니어도 된다.
:::

:::english
Joint and conditional entropy, $\operatorname{I}(X; Y)$, $\operatorname{I}(X; Z \mid Y)$, "follows", $\varphi(X)$ and $\operatorname{PM}(A)$ are as in the linked entries.

$(\Omega, m)$ is a discrete probability space with probability $P$. $S$, $T$, $U$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$ are functions with finite sets of values. $P(X = x, Y = y, Z = z)$ is the probability of the intersection of the events $\{X = x\}$, $\{Y = y\}$, $\{Z = z\}$.

1. (Data processing inequality) Suppose $\operatorname{I}(X; Z \mid Y) = 0$. Then $\operatorname{I}(X; Y) - \operatorname{I}(X; Z) = \operatorname{I}(X; Y \mid Z)$ and $\operatorname{I}(Y; Z) - \operatorname{I}(X; Z) = \operatorname{I}(Y; Z \mid X)$. Hence $\operatorname{I}(X; Z) \le \operatorname{I}(X; Y)$, with equality exactly when $\operatorname{I}(X; Y \mid Z) = 0$. Also $\operatorname{I}(X; Z) \le \operatorname{I}(Y; Z)$, with equality exactly when $\operatorname{I}(Y; Z \mid X) = 0$.
2. (Processing by a function) If $T'$ is a set and $\psi : T \to T'$ is a function, then $\operatorname{I}(X; \psi(Y) \mid Y) = 0$ and $\operatorname{I}(X; \psi(Y)) \le \operatorname{I}(X; Y)$, with equality exactly when $\operatorname{I}(X; Y \mid \psi(Y)) = 0$. If moreover $S'$ is a set and $\varphi : S \to S'$ is a function, then $\operatorname{I}(\varphi(X); \psi(Y)) \le \operatorname{I}(X; Y)$.
3. (Cases where the hypothesis holds) Let $S_0 \subseteq S$, $T_0 \subseteq T$, $U_0 \subseteq U$ be nonempty finite sets, let $p \in \operatorname{PM}(S_0)$, and let $V : T_0 \times U_0 \to \mathbb{R}$ be a function with $V(y, \cdot) \in \operatorname{PM}(U_0)$ for every $y \in T_0$, where $V(y, \cdot)$ has the value $V(y, z)$ at $z$.
   - (i) (Two stages) If $V_1 : S_0 \times T_0 \to \mathbb{R}$ is a function with $V_1(x, \cdot) \in \operatorname{PM}(T_0)$ for every $x \in S_0$, and $P(X = x, Y = y, Z = z) = p(x)\,V_1(x, y)\,V(y, z)$ for all $x \in S_0$, $y \in T_0$, $z \in U_0$, then $\operatorname{I}(X; Z \mid Y) = 0$.
   - (ii) (Sending after applying a function) Let $f : S \to T$ be a function with $f(S_0) \subseteq T_0$, and suppose $P(X = x, Z = z) = p(x)\,V(f(x), z)$ for all $x \in S_0$, $z \in U_0$. For $y \in T_0$ let $p_f(y)$ be the sum of $p(x)$ over the $x \in S_0$ with $f(x) = y$. Then $p_f \in \operatorname{PM}(T_0)$, $P(f(X) = y, Z = z) = p_f(y)\,V(y, z)$ for all $y \in T_0$, $z \in U_0$, $\operatorname{I}(X; Z \mid f(X)) = 0$, and $\operatorname{I}(X; Z) = \operatorname{I}(f(X); Z)$. The function $f$ need not be injective.
:::

## 직관

$X$를 직접 볼 수 없고 $Y$만 볼 수 있는 사람이 $Y$를 가공해 $Z$를 만든다고 합시다. 가공할 때 동전을 던져도 되지만 $X$를 따로 엿볼 수는 없습니다. 가정 $\operatorname{I}(X; Z \mid Y) = 0$은 바로 이것, 곧 $Y$를 이미 알면 $Z$가 $X$에 대해 더 알려 주는 것이 없다는 말입니다. 그러면 $Z$에 든 $X$의 정보는 모두 $Y$를 거쳐 온 것이므로 $Y$에 든 것보다 많을 수 없습니다. 자료를 아무리 잘 정리해도 없던 정보가 생기지는 않습니다.

(1)은 그 차이가 얼마인지도 말합니다. 잃어버린 양은 $\operatorname{I}(X; Y \mid Z)$, 곧 $Z$를 아는 사람에게 원래의 자료 $Y$가 아직 더 알려 줄 수 있는 양입니다.

(3)은 이 가정이 실제로 어떻게 생기는지를 적은 것입니다. 앞 단계의 값만 보고 다음 단계의 값을 정해진 확률로 고르면 가정이 성립합니다. (ii)는 $X$를 먼저 $f(X)$로 바꾸고 그것만 보고 $Z$를 고르는 경우이고, 이때는 $f$가 여러 값을 하나로 합치더라도 $Z$와의 상호정보량을 잃지 않습니다. $Z$는 처음부터 $f(X)$에만 달려 있었기 때문입니다.

## 증명

:::idea
$\operatorname{I}(X; Y, Z)$를 연쇄 법칙으로 두 가지로 편다. 한쪽에는 $\operatorname{I}(X; Z \mid Y)$가, 다른 쪽에는 $\operatorname{I}(X; Y \mid Z)$가 나온다.
:::

:::hint
(3)의 (ii)의 등식은 부등식 둘이다. 하나는 (1)에서, 다른 하나는 (2)에서 나온다.
:::

:::proof
[[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 번호를 "조건부의 (5)"처럼 쓴다.

**(1)의 증명.** 조건부의 (5)에 의해
$$
\begin{aligned}
&\operatorname{I}(X; Z) + \operatorname{I}(X; Y \mid Z) \\
&\quad = \operatorname{I}(X; Y) + \operatorname{I}(X; Z \mid Y) \\
&\quad = \operatorname{I}(X; Y)
\end{aligned}
$$
이므로 첫 등식이 성립한다. 조건부의 (1)에 의해 $\operatorname{I}(Z; X \mid Y) = \operatorname{I}(X; Z \mid Y) = 0$이므로, 지금 얻은 것을 $X$와 $Z$를 맞바꾸어 쓰면 $\operatorname{I}(Z; Y) - \operatorname{I}(Z; X) = \operatorname{I}(Z; Y \mid X)$이다. [[mutual-information|상호정보량]]의 (3)과 조건부의 (1)의 대칭에 의해 이것이 둘째 등식이다. 조건부의 (1)에 의해 두 등식의 오른쪽은 $0$ 이상이므로 부등식과 등호 조건이 나온다.

**(2)의 증명.** [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (4)의 (i)에 의해 $\operatorname{H}(\psi(Y) \mid Y) = 0$이고, 조건부의 (4)의 (i)과 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (3)에 의해 $0 \le \operatorname{H}(\psi(Y) \mid X, Y) \le \operatorname{H}(\psi(Y) \mid Y) = 0$이다. 조건부의 (4)의 (i)에서 이 두 수의 차가 $\operatorname{I}(\psi(Y); X \mid Y)$이므로 $\operatorname{I}(X; \psi(Y) \mid Y) = 0$이다. $Z = \psi(Y)$로 (1)을 쓰면 부등식과 등호 조건이 나온다.

이것을 $\operatorname{I}(\psi(Y); X)$의 둘째 자리의 $X$에 쓰면 $\operatorname{I}(\psi(Y); \varphi(X)) \le \operatorname{I}(\psi(Y); X)$이다. 상호정보량의 대칭에 의해
$$
\begin{aligned}
\operatorname{I}(\varphi(X); \psi(Y)) &\le \operatorname{I}(X; \psi(Y)) \\
&\le \operatorname{I}(X; Y)
\end{aligned}
$$
이다.

**(3)의 (i)의 증명.** 조건부의 (2)에 의해, 모든 $x \in S$, $y \in T$, $z \in U$에서
$$
\begin{aligned}
&P(X = x, Y = y, Z = z) \\
&\qquad \cdot P(Y = y) \\
&\quad = P(X = x, Y = y) \\
&\qquad \cdot P(Y = y, Z = z)
\end{aligned}
\quad (*)
$$
임을 보이면 된다. 가정의 오른쪽을 $S_0 \times T_0 \times U_0$ 위에서 더하면 $1$이므로, $X$의 값이 $S_0$에, $Y$의 값이 $T_0$에, $Z$의 값이 $U_0$에 동시에 드는 확률은 $1$이다. 따라서 $x \notin S_0$이면 $P(X = x) = 0$, $y \notin T_0$이면 $P(Y = y) = 0$, $z \notin U_0$이면 $P(Z = z) = 0$이고, 이 세 경우에는 $(*)$의 양변이 모두 $0$이다.

$x \in S_0$, $y \in T_0$, $z \in U_0$이라 하고 $c(y) = \sum_{x' \in S_0} p(x')\,V_1(x', y)$로 두자. 가정의 등식을 $z$에 대해, $x$에 대해, 둘 다에 대해 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (4), (7)) 차례로
$$
\begin{aligned}
&P(X = x, Y = y) = p(x)\,V_1(x, y), \\
&P(Y = y, Z = z) = c(y)\,V(y, z), \\
&P(Y = y) = c(y)
\end{aligned}
$$
이다. 확률이 $1$인 사건 밖을 버려도 확률은 바뀌지 않으므로 왼쪽의 확률은 그 합이다. 그러므로 $(*)$의 양변은 모두 $p(x)\,V_1(x, y)\,V(y, z)\,c(y)$이다.

**(3)의 (ii)의 증명.** $Y = f(X)$로 두자. $p_f$의 값은 $0$ 이상이고 유한집합 위의 합의 (6)에 의해 합은 $1$이다. 가정의 오른쪽을 $S_0 \times U_0$ 위에서 더하면 $1$이므로 앞과 같이 $x \notin S_0$이면 $P(X = x) = 0$, $z \notin U_0$이면 $P(Z = z) = 0$이고, $x \in S_0$이면 $P(X = x) = p(x)$이다. $y \in T_0$, $z \in U_0$이면 $f(x) = y$인 $x \in S_0$에 걸쳐 더하여
$$
\begin{aligned}
&P(Y = y, Z = z) = p_f(y)\,V(y, z), \\
&P(Y = y) = p_f(y)
\end{aligned}
$$
를 얻는다.

$(*)$를 확인하자. $f(x) \ne y$이면 $\{X = x\} \cap \{Y = y\} = \emptyset$이므로 양변이 $0$이다. $f(x) = y$이면 $\{X = x\} \subseteq \{Y = y\}$이다. 이때 $x \notin S_0$이거나 $z \notin U_0$이면 양변이 $0$이고, $x \in S_0$, $z \in U_0$이면 $y \in T_0$이고 왼쪽은 $p(x)\,V(y, z)\,p_f(y)$, 오른쪽은 $p(x) \cdot p_f(y)\,V(y, z)$이다. 따라서 $\operatorname{I}(X; Z \mid f(X)) = 0$이다.

(1)의 둘째 부등식에 의해 $\operatorname{I}(X; Z) \le \operatorname{I}(f(X); Z)$이고, (2)의 마지막 부등식을 $\varphi = f$와 항등함수 $\psi$로 쓰면 $\operatorname{I}(f(X); Z) \le \operatorname{I}(X; Z)$이다.
:::

## 예시와 반례

:::example[잘못 옮겨 적기를 두 번]
$X$는 $0$과 $1$을 반반으로 가지고, $Y$는 $X$를 옮겨 적되 확률 $1/10$로 틀린 것이며, $Z$는 $Y$를 다시 옮겨 적되 확률 $1/10$로 틀린 것이라 합시다. (3)의 (i)의 경우입니다. $Z \ne X$일 확률은 한 번만 틀릴 확률 $2 \cdot \frac{1}{10} \cdot \frac{9}{10} = \frac{9}{50}$이고
$$
\begin{aligned}
&\operatorname{I}(X; Y) = \ln 2 - \operatorname{h}(1/10) \approx 0.3681, \\
&\operatorname{I}(X; Z) = \ln 2 - \operatorname{h}(9/50) \approx 0.2218
\end{aligned}
$$
입니다. $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]입니다. 이 경우 $\operatorname{I}(Y; Z)$도 약 $0.3681$입니다.
:::

:::example[버려도 되는 것만 버리기]
$X$와 $N$이 값 전체의 집합이 유한집합인 독립인 함수이고 $Y = (X, N)$이라 합시다. $\psi(x, n) = x$로 두면 $\psi(Y) = X$이고
$$
\begin{aligned}
\operatorname{I}(X; \psi(Y)) &= \operatorname{H}(X) \\
&= \operatorname{I}(X; Y)
\end{aligned}
$$
입니다. $\psi$는 단사가 아니어도 되고, 버린 $N$이 $X$에 대해 알려 주는 것이 없어서 등호가 성립합니다.
:::

:::counterexample[가정을 뺀 경우]
$X$가 $0$과 $1$을 반반으로 가지고 $Y$는 상수이며 $Z = X$라 합시다. $\operatorname{I}(X; Y) = 0$인데 $\operatorname{I}(X; Z) = \ln 2$입니다. $Z$는 $Y$만 보고 만든 것이 아니라 $X$를 직접 본 것이고, $\operatorname{I}(X; Z \mid Y) = \operatorname{H}(X) = \ln 2$여서 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[(1)의 가정이 성립하면 $\operatorname{H}(Z) \le \operatorname{H}(Y)$인가?]
그렇지 않습니다. $Y$가 상수이고 $Z$가 $X$와 독립인 공정한 동전이면 $\operatorname{I}(X; Z \mid Y) = \operatorname{I}(X; Z) = 0$이지만 $\operatorname{H}(Y) = 0 < \ln 2 = \operatorname{H}(Z)$입니다. 가공하면서 새 우연을 섞으면 엔트로피는 늘 수 있습니다. 늘지 않는 것은 $X$와의 상호정보량입니다.
:::

:::check[$\psi$의 $Y(\Omega)$로의 제한이 단사이면 (2)의 첫 부등식은 어떻게 되는가?]
등식이 됩니다. $\psi(Y)$에서 $Y$를 되찾을 수 있기 때문입니다. [[mutual-information|상호정보량]]의 (5)의 (ii)에도 있는 사실입니다.
:::
