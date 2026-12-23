---
title: 상대 엔트로피의 볼록성과 단조성
title_en: Convexity and Monotonicity of Relative Entropy
aliases: [상대 엔트로피의 단조성, 상대 엔트로피의 볼록성, monotonicity of relative entropy, joint convexity of relative entropy, data processing inequality for relative entropy]
kind: theorem
field: information-theory
msc: ["94A17", "26D15"]
level: undergrad
summary: 두 분포를 같은 방법으로 묶거나 같은 확률 규칙으로 섞으면 상대 엔트로피는 커지지 않는다. 행마다 나누어 재는 등식을 함께 증명하고, 두 분포의 쌍을 섞은 것의 상대 엔트로피가 상대 엔트로피의 가중평균 이하라는 볼록성을 여기서 얻는다.
requires: [set, cartesian-product, function, finite-set, real-number-arithmetic, order-properties-of-reals, laws-of-logarithm, sum-over-a-finite-set, entropy-of-a-finite-distribution, binary-entropy-function, relative-entropy, log-sum-inequality]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절의 Exercise 3.4 의 2, 식 (3.19) (p.34); 11절의 Proposition 11.2 (p.104); 14절의 Theorem 14.9, (14.32), (14.33) (p.142)과 그 증명 (p.143)"
    checked: original
    note: "(3.19)가 (4)의 부등식이고(출처는 가중치 t 와 1 − t 를 반대로 붙인다) 증명은 연습문제로 남긴다. Theorem 14.9 는 밀도행렬의 상대 엔트로피에서 볼록성과 단조성이 서로 같은 말이라고 적는다. 이 항목이 (4)를 (1)과 (2)에서 얻는 것도 그 한 방향이고, 출처의 증명도 번호를 붙인 두 결합 분포에 해당하는 (14.36)에 단조성을 쓴다. Proposition 11.2 는 σ-대수를 작게 하면 상대 엔트로피가 커지지 않는다는 것으로, (1)과 같은 내용의 일반 확률공간 꼴이다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.4절 Monotonicity of Relative Entropy, 식 (2.27)–(2.33) (p.8)과 각주 4 (p.9)"
    checked: original
    note: "(2.28)이 (1)에서 φ 가 곱집합의 사영인 경우이다. 출처는 두 상대 엔트로피의 차를 행마다의 상대 엔트로피의 가중합 (2.32)로 적어 0 이상임을 보이며, 이 계산이 (2)의 등식에 해당한다. 각주 4 는 (3)처럼 확률 규칙으로 섞는 꼴이 더 일반적이라고만 적고 설명하지 않는다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy_convex.v:193 (convex_relative_entropy); information_theory/entropy.v:1201 (cond_relative_entropy), 1216 (chain_rule_relative_entropy); probability/partition_inequality.v:65 (partition_inequality)"
    checked: original
    note: "convex_relative_entropy 가 (4)이고 점마다 로그합 부등식을 써서 증명한다. entropy.v 의 1216행은 상대 엔트로피의 연쇄 법칙으로 (2)의 등식이다. partition_inequality 는 (1)에서 B 의 원소가 둘인 경우이고 조각마다 로그합 부등식을 쓴다. 이 항목의 (1)의 증명도 같은 방법이다. 출처의 로그는 밑이 2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 $\operatorname{supp} p$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이며, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $A$와 $B$는 공집합이 아닌 유한집합이고, $p, q \in \operatorname{PM}(A)$이며 $p$는 $q$로 지배된다고 하자.

1. (묶으면 커지지 않는다) $\varphi : A \to B$가 함수이고, $b \in B$마다
   $$
   \begin{aligned}
   &p'(b) = \sum_{a \in A,\ \varphi(a) = b} p(a), \\
   &q'(b) = \sum_{a \in A,\ \varphi(a) = b} q(a)
   \end{aligned}
   $$
   라 하자. 그러면 $p', q' \in \operatorname{PM}(B)$이고 $p'$은 $q'$으로 지배되며
   $$
   \operatorname{D}(p' \,\|\, q') \le \operatorname{D}(p \,\|\, q)
   $$
   이다. 등호가 성립하는 것은 정확히 모든 $a \in A$에서 $p(a)\,q'(\varphi(a)) = p'(\varphi(a))\,q(a)$일 때이다.
2. (행마다 나누기) $V, V' : A \times B \to \mathbb{R}$가 함수이고, 모든 $a \in A$에서 $b$에서의 값이 $V(a, b)$, $V'(a, b)$인 두 함수 $V(a, \cdot)$, $V'(a, \cdot)$가 $\operatorname{PM}(B)$의 원소이며 $V(a, \cdot)$가 $V'(a, \cdot)$로 지배된다고 하자. $r(a, b) = p(a)\,V(a, b)$, $s(a, b) = q(a)\,V'(a, b)$로 두면 $r, s \in \operatorname{PM}(A \times B)$이고 $r$는 $s$로 지배되며
   $$
   \begin{aligned}
   &\operatorname{D}(r \,\|\, s) = \operatorname{D}(p \,\|\, q) \\
   &\quad + \sum_{a \in A} p(a) \\
   &\qquad \cdot \operatorname{D}\bigl(V(a, \cdot) \,\|\, V'(a, \cdot)\bigr)
   \end{aligned}
   $$
   이다.
3. (같은 규칙으로 섞으면 커지지 않는다) $V : A \times B \to \mathbb{R}$가 함수이고 모든 $a \in A$에서 $V(a, \cdot) \in \operatorname{PM}(B)$라 하자. $b \in B$마다
   $$
   \begin{aligned}
   &\hat{p}(b) = \sum_{a \in A} p(a)\,V(a, b), \\
   &\hat{q}(b) = \sum_{a \in A} q(a)\,V(a, b)
   \end{aligned}
   $$
   로 두면 $\hat{p}, \hat{q} \in \operatorname{PM}(B)$이고 $\hat{p}$는 $\hat{q}$로 지배되며 $\operatorname{D}(\hat{p} \,\|\, \hat{q}) \le \operatorname{D}(p \,\|\, q)$이다.
4. (볼록성) $p_1, p_2, q_1, q_2 \in \operatorname{PM}(A)$이고 $p_1$은 $q_1$로, $p_2$는 $q_2$로 지배되며 $0 \le t \le 1$이라 하자. 그러면 $(1 - t)p_1 + tp_2$와 $(1 - t)q_1 + tq_2$는 $\operatorname{PM}(A)$의 원소이고, 앞의 것은 뒤의 것으로 지배되며
   $$
   \begin{aligned}
   &\operatorname{D}\bigl((1 - t)p_1 + tp_2 \\
   &\qquad \,\|\, (1 - t)q_1 + tq_2\bigr) \\
   &\quad \le (1 - t)\operatorname{D}(p_1 \,\|\, q_1) \\
   &\qquad + t\operatorname{D}(p_2 \,\|\, q_2)
   \end{aligned}
   $$
   이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$, "dominated", $\operatorname{D}(p \,\|\, q)$ and sums over finite sets are as in the linked entries. Let $A$ and $B$ be nonempty finite sets, and let $p, q \in \operatorname{PM}(A)$ with $p$ dominated by $q$.

1. (Lumping does not increase it) Let $\varphi : A \to B$ be a function, and for $b \in B$ let $p'(b)$ and $q'(b)$ be the sums of $p(a)$ and of $q(a)$ over the $a \in A$ with $\varphi(a) = b$. Then $p', q' \in \operatorname{PM}(B)$, $p'$ is dominated by $q'$, and $\operatorname{D}(p' \,\|\, q') \le \operatorname{D}(p \,\|\, q)$. Equality holds exactly when $p(a)\,q'(\varphi(a)) = p'(\varphi(a))\,q(a)$ for all $a \in A$.
2. (Splitting by rows) Let $V, V' : A \times B \to \mathbb{R}$ be functions such that for every $a \in A$ the functions $V(a, \cdot)$ and $V'(a, \cdot)$, with values $V(a, b)$ and $V'(a, b)$ at $b$, are elements of $\operatorname{PM}(B)$ and $V(a, \cdot)$ is dominated by $V'(a, \cdot)$. Put $r(a, b) = p(a)\,V(a, b)$ and $s(a, b) = q(a)\,V'(a, b)$. Then $r, s \in \operatorname{PM}(A \times B)$, $r$ is dominated by $s$, and $\operatorname{D}(r \,\|\, s) = \operatorname{D}(p \,\|\, q) + \sum_{a \in A} p(a) \operatorname{D}(V(a, \cdot) \,\|\, V'(a, \cdot))$.
3. (Mixing by a common rule does not increase it) Let $V : A \times B \to \mathbb{R}$ be a function with $V(a, \cdot) \in \operatorname{PM}(B)$ for every $a \in A$. For $b \in B$ put $\hat{p}(b) = \sum_{a \in A} p(a)\,V(a, b)$ and $\hat{q}(b) = \sum_{a \in A} q(a)\,V(a, b)$. Then $\hat{p}, \hat{q} \in \operatorname{PM}(B)$, $\hat{p}$ is dominated by $\hat{q}$, and $\operatorname{D}(\hat{p} \,\|\, \hat{q}) \le \operatorname{D}(p \,\|\, q)$.
4. (Convexity) Let $p_1, p_2, q_1, q_2 \in \operatorname{PM}(A)$ with $p_1$ dominated by $q_1$ and $p_2$ dominated by $q_2$, and let $0 \le t \le 1$. Then $(1 - t)p_1 + tp_2$ and $(1 - t)q_1 + tq_2$ are elements of $\operatorname{PM}(A)$, the former is dominated by the latter, and $\operatorname{D}((1 - t)p_1 + tp_2 \,\|\, (1 - t)q_1 + tq_2) \le (1 - t)\operatorname{D}(p_1 \,\|\, q_1) + t\operatorname{D}(p_2 \,\|\, q_2)$.
:::

## 직관

상대 엔트로피 $\operatorname{D}(p \,\|\, q)$는 자료가 $p$에서 나올 때 "$q$가 아니다"라는 것이 얼마나 뚜렷이 드러나는지를 재는 수입니다. 자료를 그대로 보지 않고 몇 가지를 한 이름으로 묶어서 보면((1)), 또는 자료마다 정해진 확률로 다른 글자로 바꾼 것만 보면((3)), 두 분포를 가르기가 더 쉬워지지는 않습니다. 묶거나 섞는 방법이 $p$와 $q$에서 같으므로, 그 과정이 새 단서를 만들지 못하기 때문입니다.

(1)의 등호 조건은 함께 묶인 점들에서 $p$와 $q$의 비가 같다는 것입니다. 그런 묶음에서는 어느 점이 나왔는지를 더 알아도 $p$와 $q$를 가르는 데 도움이 되지 않습니다.

(4)는 (1)에서 나옵니다. 먼저 $1$과 $2$ 가운데 하나를 확률 $1 - t$와 $t$로 뽑고, 그 번호의 분포에서 $a$를 뽑는다고 합시다. 번호까지 보면 두 상대 엔트로피의 가중평균이 나오고, 번호를 잊고 $a$만 보면 섞은 분포가 나옵니다. 번호를 잊는 것이 묶는 일입니다.

## 증명

:::idea
(1)은 $\varphi$가 만드는 조각마다 로그합 부등식을 쓰고 더한 것이다. (2)는 로그가 곱을 합으로 바꾸는 계산이다. (3)과 (4)는 (2)로 곱집합 위의 두 분포를 만든 뒤 한 좌표를 잊는 (1)을 쓴다.
:::

:::hint
(3)에서 $A \times B$ 위의 두 분포 $p(a)V(a, b)$와 $q(a)V(a, b)$의 상대 엔트로피는 얼마인가? 두 분포의 둘째 좌표만 보면 무엇이 되는가?
:::

:::proof
**(1)의 증명.** $b \in B$마다 $A_b = \{a \in A : \varphi(a) = b\}$로 두자($A_b$는 공집합일 수 있다). $p'(b)$와 $q'(b)$는 $0$ 이상이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 $B$ 위의 합은 각각 $1$이다. $q'(b) = 0$이면 같은 항목의 (5)의 (iii)에 의해 $a \in A_b$에서 $q(a) = 0$이고, 따라서 $p(a) = 0$이며 $p'(b) = 0$이다. 그러므로 $p'$은 $q'$으로 지배된다.

$b \in B$마다 $L_b$를 $a \in A_b \cap \operatorname{supp} p$에 걸친 $p(a) \ln \frac{p(a)}{q(a)}$의 합이라 하자. 유한집합 위의 합의 (6)을 $\varphi$의 $\operatorname{supp} p$로의 제한에 쓰면 $\operatorname{D}(p \,\|\, q) = \sum_{b \in B} L_b$이다. $p$와 $q$를 $A_b$로 제한한 두 함수는 [[log-sum-inequality|로그합 부등식]]의 가정을 만족하고, 그 합은 $p'(b)$와 $q'(b)$이다. 그러므로 $p'(b) = 0$이면 $L_b = 0$이고, $p'(b) > 0$이면
$$
p'(b) \ln \frac{p'(b)}{q'(b)} \le L_b
$$
이며 등호가 성립하는 것은 정확히 모든 $a \in A_b$에서 $p(a) = \frac{p'(b)}{q'(b)}\,q(a)$일 때이다. $b \in \operatorname{supp} p'$에 걸쳐 더하면
$$
\begin{aligned}
\operatorname{D}(p' \,\|\, q') &\le \sum_{b \in \operatorname{supp} p'} L_b \\
&= \operatorname{D}(p \,\|\, q)
\end{aligned}
$$
이다. 항마다 오른쪽에서 왼쪽을 뺀 수가 $0$ 이상이므로, 등호가 성립하는 것은 정확히 모든 $b \in \operatorname{supp} p'$에서 위의 등호가 성립할 때이다. 이것은 $p'(\varphi(a)) > 0$인 모든 $a$에서 $p(a)\,q'(\varphi(a)) = p'(\varphi(a))\,q(a)$라는 말이다. $p'(\varphi(a)) = 0$이면 $p(a) = 0$이므로 이 등식은 늘 성립한다.

**(2)의 증명.** $r$와 $s$의 값은 $0$ 이상이고, 유한집합 위의 합의 (7)에 의해 $r$의 합은 $\sum_{a \in A} p(a) \sum_{b \in B} V(a, b) = \sum_{a \in A} p(a) = 1$이다. $s$도 같다. $s(a, b) = 0$이면 $q(a) = 0$이거나 $V'(a, b) = 0$이고, 앞의 경우 $p(a) = 0$, 뒤의 경우 $V(a, b) = 0$이므로 $r(a, b) = 0$이다. $r(a, b) > 0$인 것은 정확히 $a \in \operatorname{supp} p$이고 $b \in \operatorname{supp} V(a, \cdot)$일 때이고, 이때 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\ln \frac{r(a, b)}{s(a, b)} = \ln \frac{p(a)}{q(a)} + \ln \frac{V(a, b)}{V'(a, b)}
$$
이다. $r(a, b) = p(a)V(a, b)$를 곱해 $\operatorname{supp} r$ 위에서, 첫 좌표마다 나누어(유한집합 위의 합의 (6)) 더하면
$$
\begin{aligned}
&\operatorname{D}(r \,\|\, s) = \sum_{a \in \operatorname{supp} p} p(a) \ln \frac{p(a)}{q(a)} \\
&\quad + \sum_{a \in \operatorname{supp} p} p(a) \\
&\qquad \cdot \operatorname{D}\bigl(V(a, \cdot) \,\|\, V'(a, \cdot)\bigr)
\end{aligned}
$$
이다. 첫 합에서는 $a \in \operatorname{supp} p$마다 $V(a, b)$의 합이 $1$임을 썼다. 둘째 합에 $p(a) = 0$인 $a$의 항을 더해도 값은 같다.

**(3)의 증명.** (2)를 $V' = V$로 쓴다. 모든 $a$에서 $\operatorname{D}(V(a, \cdot) \,\|\, V(a, \cdot)) = 0$이므로([[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)) $\operatorname{D}(r \,\|\, s) = \operatorname{D}(p \,\|\, q)$이다. $(a, b)$에서의 값이 $b$인 함수 $A \times B \to B$로 $r$와 $s$를 묶으면 $\hat{p}$와 $\hat{q}$가 된다. (1)을 쓴다.

**(4)의 증명.** (2)를 $A$와 $B$ 대신 $\{1, 2\}$와 $A$에 쓴다. $\{1, 2\}$ 위의 두 분포는 모두 $\mu(1) = 1 - t$, $\mu(2) = t$인 $\mu$로 두고, $V(i, a) = p_i(a)$, $V'(i, a) = q_i(a)$로 둔다. $\operatorname{D}(\mu \,\|\, \mu) = 0$이므로 $r(i, a) = \mu(i)p_i(a)$와 $s(i, a) = \mu(i)q_i(a)$는 $\operatorname{PM}(\{1, 2\} \times A)$의 원소이고
$$
\begin{aligned}
&\operatorname{D}(r \,\|\, s) \\
&\quad = (1 - t)\operatorname{D}(p_1 \,\|\, q_1) + t\operatorname{D}(p_2 \,\|\, q_2)
\end{aligned}
$$
이다. $(i, a)$에서의 값이 $a$인 함수로 $r$와 $s$를 묶으면 $(1 - t)p_1 + tp_2$와 $(1 - t)q_1 + tq_2$가 된다. (1)을 쓴다.
:::

## 예시와 반례

:::example[네 점을 두 묶음으로]
$A = \{1, 2, 3, 4\}$에서 $p = (1/2, 1/4, 1/8, 1/8)$이고 $q$는 균등 분포라 합시다. $\operatorname{D}(p \,\|\, q) = \ln 4 - \operatorname{H}(p) = \frac{1}{4}\ln 2 \approx 0.1733$입니다. $1$과 $2$를 한 묶음으로, $3$과 $4$를 다른 묶음으로 하면 $p' = (3/4, 1/4)$, $q' = (1/2, 1/2)$이고
$$
\operatorname{D}(p' \,\|\, q') = \ln 2 - \operatorname{h}(1/4) \approx 0.1308
$$
입니다. 여기서 $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]입니다. 첫 묶음 안에서 비 $p/q$가 $2$와 $1$로 달랐으므로 순부등식입니다.
:::

:::example[묶어도 줄지 않는 경우]
같은 $A$와 $q$에서 $p = (3/8, 3/8, 1/8, 1/8)$이라 하고 앞과 같이 묶읍시다. 첫 묶음에서 $p/q$는 늘 $3/2$이고 둘째 묶음에서는 늘 $1/2$입니다. 등호 조건이 성립하고, 두 상대 엔트로피는 모두 $\ln 2 - \operatorname{h}(1/4)$입니다.
:::

:::counterexample[두 분포를 서로 다른 행으로 섞은 경우]
$A = \{1\}$이고 $p(1) = q(1) = 1$이면 $\operatorname{D}(p \,\|\, q) = 0$입니다. $B = \{0, 1\}$에서 $p$는 행 $(1, 0)$으로, $q$는 행 $(1/2, 1/2)$로 섞으면 결과는 $(1, 0)$과 $(1/2, 1/2)$이고 그 상대 엔트로피는 $\ln 2 > 0$입니다. (3)은 두 분포에 같은 $V$를 쓸 때의 말입니다.
:::

## 확인 질문

:::check[$B$의 원소가 하나이면 (1)은 무엇을 말하는가?]
$p'$과 $q'$이 모두 한 점에 확률 $1$을 주는 분포이므로 왼쪽은 $0$이고, (1)은 $0 \le \operatorname{D}(p \,\|\, q)$가 됩니다. 등호 조건은 모든 $a$에서 $p(a) = q(a)$라는 것이어서 깁스 부등식과 같은 내용입니다.
:::

:::check[$p_1 = (1, 0)$, $p_2 = (0, 1)$, $q_1 = q_2 = (1/2, 1/2)$이고 $t = 1/2$이면 (4)의 두 변은 얼마인가?]
섞은 두 분포가 모두 $(1/2, 1/2)$이므로 왼쪽은 $0$입니다. $\operatorname{D}(p_1 \,\|\, q_1) = \operatorname{D}(p_2 \,\|\, q_2) = \ln 2$이므로 오른쪽은 $\ln 2$입니다.
:::
