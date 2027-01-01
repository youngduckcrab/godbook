---
title: 프랭클린의 대합
title_en: Franklin's Involution
aliases: ["프랭클린의 전단사", "프랭클린 대합", "Franklin's involution", "Franklin's bijection"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A19", "11P81"]
level: undergrad
summary: "항이 서로 다른 분할에서 가장 작은 항을 큰 항들에 하나씩 나누어 주거나 거꾸로 하는 조작이 크기를 지키고 길이의 홀짝을 바꾸는 대합임을 증명한다. 짝이 없는 분할의 크기는 꼭 오각수이다."
requires: [integer-partition, generalized-pentagonal-numbers, prime-number, injective-surjective-bijective, number-of-elements-is-unique, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: chapman-franklin-argument-zagier
    loc: "1 Introduction, p. 2; 2 Proof of Theorem 1, pp. 2–3; References [3], p. 5"
    checked: original
    note: "두 조작과 예외인 분할의 정의가 이 항목과 같다. 출처는 가장 작은 항을 a, 처음부터 1 씩 줄어드는 항의 개수를 b 로 쓰고, 예외가 아닌 분할이 예외가 아닌 분할로 가고 두 번 하면 제자리로 온다는 것을 증명 없이 적는다. 이 항목의 증명은 그 확인을 경우를 나누어 적은 것이다. 빈 분할도 예외로 보는 것과 예외인 분할의 두 꼴도 출처와 같다. (3)은 서론에 항의 개수가 짝수인 것과 홀수인 것의 개수의 차 d_e(N) − d_o(N) 의 식으로 있다. 출처는 이 식과 논법이 Franklin 의 1881년 논문의 것이라고 적는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.3.3. Proof of Jacobi’s triple product identity, p. 237"
    checked: original
    note: "오각수 정리를 삼중곱에서 얻은 뒤, 더 직접적인 증명이 있는 문헌들을 가리킨다. 대합 자체는 이 자리에서 설명하지 않는다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 3.2 뒤의 (3.9), p. 13"
    checked: original
    note: "(3)을 기호 ϵ(n) 으로 적는다. ϵ(n) 은 오각수 정리의 오른쪽의 n차 계수이고, 출처는 이것이 서로 다른 항 짝수 개로 된 n 의 분할의 개수에서 홀수 개로 된 것의 개수를 뺀 수라고 되새긴다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
수의 분할 $\lambda = (\lambda_1, \dots, \lambda_{\ell})$, 길이 $\ell(\lambda)$, 크기 $|\lambda|$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]]의 것이다. 항이 서로 다른 분할, 곧 $\lambda_1 > \lambda_2 > \cdots > \lambda_{\ell}$인 분할 전체의 집합을 $\mathscr{D}$라 한다. $\emptyset \in \mathscr{D}$이다. $\omega(j) = j(3j - 1)/2$는 [[generalized-pentagonal-numbers|오각수]]의 것이다.

**두 수.** $\lambda \in \mathscr{D}$, $\lambda \ne \emptyset$이고 $\ell = \ell(\lambda)$라 하자. $\lambda$의 가장 작은 항 $\lambda_{\ell}$을 $a(\lambda)$로, $1 \le i \le \ell$이고 $\lambda_i = \lambda_1 - i + 1$인 정수 $i$ 가운데 가장 큰 것을 $b(\lambda)$로 쓴다. $i = 1$은 언제나 이런 정수이다. $1 \le i \le \ell$이면 $\lambda_i \le \lambda_1 - i + 1$이고, 등식은 정확히 $i \le b(\lambda)$일 때 성립한다.

**예외인 분할.** $\lambda \in \mathscr{D}$가 **예외**라는 것은 $\lambda = \emptyset$이거나, $b(\lambda) = \ell(\lambda)$이고 $a(\lambda)$가 $b(\lambda)$나 $b(\lambda) + 1$이라는 것이다. 예외가 아닌 $\mathscr{D}$의 원소 전체의 집합을 $\mathscr{D}^{\circ}$로 쓴다.

**조작.** $\lambda \in \mathscr{D}^{\circ}$이고 $\ell = \ell(\lambda)$, $a = a(\lambda)$, $b = b(\lambda)$라 하자. 열 $\Phi(\lambda)$를 다음과 같이 정한다.

- (가) $a \le b$이면, 가장 작은 항 $\lambda_{\ell}$을 지우고 앞의 $a$개의 항에 $1$씩 더한다. 이때 $a \le \ell - 1$이다.
- (나) $a > b$이면, 앞의 $b$개의 항에서 $1$씩 빼고 맨 뒤에 항 $b$를 붙인다.

다음이 성립한다.

1. (대합) $\lambda \in \mathscr{D}^{\circ}$이면 $\Phi(\lambda) \in \mathscr{D}^{\circ}$이고 $\Phi(\Phi(\lambda)) = \lambda$이다. 크기는 $|\Phi(\lambda)| = |\lambda|$로 같고, 길이는 (가)이면 $1$ 줄고 (나)이면 $1$ 는다. $\lambda$가 (가)이면 $\Phi(\lambda)$는 (나)이고, $\lambda$가 (나)이면 $\Phi(\lambda)$는 (가)이다.
2. (예외의 목록) 자연수 $k$에 대하여
   $$
   \begin{aligned}
   &\eta_k = (2k - 1, 2k - 2, \dots, k), \\
   &\eta_{-k} = (2k, 2k - 1, \dots, k + 1)
   \end{aligned}
   $$
   로 두고 $\eta_0 = \emptyset$으로 두자. 예외인 분할은 정확히 $\eta_j$($j \in \mathbb{Z}$)이고, 서로 다른 $j$는 서로 다른 분할을 준다. $\ell(\eta_j) = |j|$이고 $|\eta_j| = \omega(j)$이다.
3. (짝수 길이와 홀수 길이) $n$이 $0$ 이상인 정수이고 $\mathscr{D}_n = \{\lambda \in \mathscr{D} : |\lambda| = n\}$이라 하자. $\mathscr{D}_n$은 유한집합이고
   $$
   \begin{aligned}
   &\sum_{\lambda \in \mathscr{D}_n} (-1)^{\ell(\lambda)} \\
   &\quad =
   \begin{cases}
   (-1)^j & (n = \omega(j)), \\
   0 & (\text{그 밖의 } n)
   \end{cases}
   \end{aligned}
   $$
   이다. 첫 줄은 $n = \omega(j)$인 정수 $j$가 있는 경우이다. 왼쪽은 $\mathscr{D}_n$에서 길이가 짝수인 것의 개수에서 홀수인 것의 개수를 뺀 것이다.
:::

:::english
Partitions $\lambda = (\lambda_1, \dots, \lambda_{\ell})$, the length $\ell(\lambda)$, the size $|\lambda|$ and the empty partition $\emptyset$ are as in the entry on integer partitions. $\mathscr{D}$ is the set of all partitions with distinct parts, that is, with $\lambda_1 > \lambda_2 > \cdots > \lambda_{\ell}$. We have $\emptyset \in \mathscr{D}$. $\omega(j) = j(3j - 1)/2$ is as in the entry on pentagonal numbers.

**Two numbers.** Let $\lambda \in \mathscr{D}$, $\lambda \ne \emptyset$, $\ell = \ell(\lambda)$. Write $a(\lambda)$ for the smallest part $\lambda_{\ell}$, and $b(\lambda)$ for the largest integer $i$ with $1 \le i \le \ell$ and $\lambda_i = \lambda_1 - i + 1$. The integer $i = 1$ always has this property. For $1 \le i \le \ell$ we have $\lambda_i \le \lambda_1 - i + 1$, with equality exactly when $i \le b(\lambda)$.

**Exceptional partitions.** $\lambda \in \mathscr{D}$ is **exceptional** if $\lambda = \emptyset$, or $b(\lambda) = \ell(\lambda)$ and $a(\lambda)$ is $b(\lambda)$ or $b(\lambda) + 1$. The set of elements of $\mathscr{D}$ that are not exceptional is written $\mathscr{D}^{\circ}$.

**The move.** Let $\lambda \in \mathscr{D}^{\circ}$, $\ell = \ell(\lambda)$, $a = a(\lambda)$, $b = b(\lambda)$. Define a sequence $\Phi(\lambda)$ as follows.

- (A) If $a \le b$, delete the smallest part $\lambda_{\ell}$ and add $1$ to each of the first $a$ parts. Here $a \le \ell - 1$.
- (B) If $a > b$, subtract $1$ from each of the first $b$ parts and append the part $b$ at the end.

The following hold.

1. (Involution) If $\lambda \in \mathscr{D}^{\circ}$, then $\Phi(\lambda) \in \mathscr{D}^{\circ}$ and $\Phi(\Phi(\lambda)) = \lambda$. The size is unchanged, $|\Phi(\lambda)| = |\lambda|$, and the length decreases by $1$ in case (A) and increases by $1$ in case (B). If $\lambda$ is in case (A), then $\Phi(\lambda)$ is in case (B), and if $\lambda$ is in case (B), then $\Phi(\lambda)$ is in case (A).
2. (List of the exceptions) For a positive integer $k$ put
   $$
   \begin{aligned}
   &\eta_k = (2k - 1, 2k - 2, \dots, k), \\
   &\eta_{-k} = (2k, 2k - 1, \dots, k + 1),
   \end{aligned}
   $$
   and put $\eta_0 = \emptyset$. The exceptional partitions are exactly the $\eta_j$ ($j \in \mathbb{Z}$), and different $j$ give different partitions. We have $\ell(\eta_j) = |j|$ and $|\eta_j| = \omega(j)$.
3. (Even and odd length) Let $n \ge 0$ be an integer and $\mathscr{D}_n = \{\lambda \in \mathscr{D} : |\lambda| = n\}$. Then $\mathscr{D}_n$ is finite and
   $$
   \begin{aligned}
   &\sum_{\lambda \in \mathscr{D}_n} (-1)^{\ell(\lambda)} \\
   &\quad =
   \begin{cases}
   (-1)^j & (n = \omega(j)), \\
   0 & (\text{other } n).
   \end{cases}
   \end{aligned}
   $$
   The first line is the case that there is an integer $j$ with $n = \omega(j)$. The left-hand side is the number of elements of $\mathscr{D}_n$ of even length minus the number of those of odd length.
:::

## 직관

항이 서로 다른 분할을 영 그림으로 그리면 두 군데가 눈에 띕니다. 하나는 맨 아래 행이고, 길이가 $a$입니다. 다른 하나는 첫 행의 오른쪽 끝 칸에서 한 칸씩 왼쪽 아래로 내려가는 비스듬한 줄이고, 길이가 $b$입니다. 처음 $b$개의 항이 $1$씩 줄어드는 동안 그 끝 칸들이 이 줄을 이룹니다.

맨 아래 행이 비스듬한 줄보다 길지 않으면 그 행을 떼어 비스듬한 줄 바로 바깥에 새 줄로 붙입니다. 반대로 비스듬한 줄이 더 짧으면 그 줄을 떼어 맨 아래에 새 행으로 놓습니다. 앞의 조작이 만든 새 비스듬한 줄의 길이는 꼭 $a$이고 남은 행은 모두 $a$보다 기니, 뒤의 조작을 하면 원래대로 돌아옵니다. 행이 하나 늘거나 줄기 때문에 길이의 홀짝이 바뀝니다.

빈 분할을 빼면, 짝을 지을 수 없는 경우는 맨 아래 행과 비스듬한 줄이 칸 하나를 함께 쓸 때 생깁니다. $b = \ell$이면 비스듬한 줄이 맨 아래 행까지 내려옵니다. 이때 $a = b$이면 행을 떼고 나서 $1$씩 더할 행이 하나 모자라고, $a = b + 1$이면 비스듬한 줄을 떼고 남은 맨 아래 행의 길이가 새로 놓을 행과 같아집니다. 이 두 모양의 칸 수가 오각수입니다.

:::figure{name="franklin-involution" alt="분할 (5, 4, 3, 2)의 영 그림과 그 아래에 놓인 (6, 5, 3)의 영 그림. 맨 아래 행의 두 칸이 처음 두 행의 오른쪽 끝으로 옮겨 가 있다."}
위는 $\lambda$의 영 그림입니다. 색칠한 행이 길이 $a$인 맨 아래 행이고, 점을 찍은 칸이 길이 $b$인 비스듬한 줄입니다. 아래의 $\Phi(\lambda)$에서는 옮겨 놓은 칸에 굵은 테를 둘렀습니다. 크기 $n$을 $7$, $12$, $15$와 같은 오각수로 두고 분할을 차례로 고르면 짝이 없는 예외를 하나 만납니다.
:::

## 증명

:::idea
조작한 뒤의 분할에서 두 수 $a$와 $b$가 무엇이 되는지 계산한다. (가)를 하면 새 $b$가 옛 $a$이고 새 $a$는 그보다 크다. (나)를 하면 새 $a$가 옛 $b$이고 새 $b$는 그보다 작지 않다.
:::

:::hint
(가)에서 $a = \ell$이면 $b = \ell = a$가 되어 예외이다. (나)에서 $b = \ell$이면 예외가 아니므로 $a \ge b + 2$이다.
:::

:::hint
$b < \ell$이면 $\lambda_{b+1} \le \lambda_b - 2$이다. $\lambda_{b+1} = \lambda_b - 1$이면 $b$가 더 컸을 것이다.
:::

:::proof
**두 수에 관한 문장.** 항이 서로 다르므로 $1 \le i < \ell$이면 $\lambda_{i+1} + (i + 1) \le \lambda_i + i$이다([[prime-number|소수]]의 (Z1)). 곧 $\lambda_i + i$는 $i$가 커질 때 커지지 않는다. 따라서 $\lambda_i + i \le \lambda_1 + 1$이고, $i = b(\lambda)$에서 등식이 성립하면 $i \le b(\lambda)$인 모든 $i$에서도 성립한다. $i > b(\lambda)$이면 $b(\lambda)$의 정의에 의해 등식이 성립하지 않는다. $b < \ell$이면 $\lambda_{b+1} < \lambda_1 - b = \lambda_b - 1$이므로
$$
\lambda_{b+1} \le \lambda_b - 2
$$
이다. (가)에서 $a \le b \le \ell$이다. $a = \ell$이면 $b = \ell = a$여서 예외이므로 $a \le \ell - 1$이다.

**1의 증명.** $\mu = \Phi(\lambda)$라 하자.

(가)인 경우. $\ell' = \ell - 1 \ge a \ge 1$로 두면 $\mu = (\mu_1, \dots, \mu_{\ell'})$이고, $i \le a$이면 $\mu_i = \lambda_i + 1$, $a < i \le \ell'$이면 $\mu_i = \lambda_i$이다. 이웃한 항의 차는 줄지 않으므로 $\mu_1 > \cdots > \mu_{\ell'}$이고, 항은 모두 양의 정수이다. 곧 $\mu \in \mathscr{D}$이고 $\mu \ne \emptyset$이다. $|\mu| = |\lambda| - a + a = |\lambda|$이고 $\ell(\mu) = \ell - 1$이다.

$a(\mu) = \mu_{\ell'} \ge \lambda_{\ell - 1} > \lambda_{\ell} = a$이다. $i \le a$이면 $a \le b$이므로 $\mu_i = \lambda_1 - i + 2 = \mu_1 - i + 1$이다. $a < \ell'$이면 $\mu_{a+1} = \lambda_{a+1} \le \lambda_1 - a < \mu_1 - (a + 1) + 1$이다. 따라서 $b(\mu) = a$이고 $a(\mu) > b(\mu)$이다.

$\mu$가 예외라면 $b(\mu) = \ell'$이고 $a(\mu) = b(\mu) + 1$이다($a(\mu) > b(\mu)$이므로). 그러면 $\ell' = a$이고 마지막 항에도 $1$을 더했으므로 $a(\mu) = \lambda_{\ell - 1} + 1 \ge a + 2 = b(\mu) + 2$가 되어 모순이다. 따라서 $\mu \in \mathscr{D}^{\circ}$이고 $\mu$는 (나)이다. $\Phi(\mu)$는 $\mu$의 앞의 $b(\mu) = a$개의 항에서 $1$씩 빼고 $a$를 붙인 것이므로 $\lambda$이다.

(나)인 경우. $\mu$의 길이는 $\ell + 1$이다. $i \le b$이면 $\mu_i = \lambda_i - 1$, $b < i \le \ell$이면 $\mu_i = \lambda_i$, $\mu_{\ell+1} = b$이다. $\mu \in \mathscr{D}$임을 보인다. $b < \ell$이면 $\lambda_b - 1 > \lambda_{b+1}$이므로 $\mu_1 > \cdots > \mu_{\ell}$이고 $\mu_{\ell} = \lambda_{\ell} = a > b$이다. $b = \ell$이면 $\lambda$가 예외가 아니고 $a > b$이므로 $a \ge b + 2$이고, $\mu_1 > \cdots > \mu_{\ell} = a - 1 > b$이다. 어느 경우나 항은 서로 다른 양의 정수이다. $|\mu| = |\lambda| - b + b = |\lambda|$이다.

$a(\mu) = b$이다. $i \le b$이면 $\mu_i = \lambda_1 - i = \mu_1 - i + 1$이므로 $b(\mu) \ge b = a(\mu)$이다. $\mu$가 예외라면 $b(\mu) = \ell + 1$이고 $a(\mu) \ge b(\mu)$이므로 $b \ge \ell + 1$인데, $b \le \ell$이므로 모순이다. 따라서 $\mu \in \mathscr{D}^{\circ}$이고 $\mu$는 (가)이다. $\Phi(\mu)$는 $\mu$의 가장 작은 항 $b$를 지우고 앞의 $b$개의 항에 $1$씩 더한 것이므로 $\lambda$이다.

**2의 증명.** $k \ge 1$이면 $\eta_k$와 $\eta_{-k}$는 길이가 $k$이고 항이 $1$씩 줄어드므로 $b = k = \ell$이며, 가장 작은 항은 각각 $k$와 $k + 1$이다. 그러므로 예외이다. 거꾸로 $\lambda \ne \emptyset$이 예외이고 $k = \ell(\lambda) = b(\lambda)$라 하면, $\lambda_i = \lambda_1 - i + 1$($1 \le i \le k$)이고 $\lambda_k = \lambda_1 - k + 1$은 $k$이거나 $k + 1$이다. 앞의 경우 $\lambda_1 = 2k - 1$이어서 $\lambda = \eta_k$이고, 뒤의 경우 $\lambda_1 = 2k$이어서 $\lambda = \eta_{-k}$이다. 크기는 오각수의 (2)에 의해 $\omega(k)$와 $\omega(-k)$이고, $|\emptyset| = 0 = \omega(0)$이다. 오각수의 (4)에 의해 서로 다른 $j$에서 크기가 다르므로 $\eta_j$는 서로 다르다.

**3의 증명.** $n$의 분할은 유한 개이므로(수의 분할의 (3)) $\mathscr{D}_n$은 유한집합이다. $\mathscr{D}^{\circ} \cap \mathscr{D}_n$에서 길이가 짝수인 것 전체를 $P$, 홀수인 것 전체를 $M$이라 하자. (1)에 의해 $\Phi$는 $P$를 $M$으로, $M$을 $P$로 보내고 두 번 하면 제자리로 온다. 따라서 $\Phi$는 $P$에서 $M$으로의 [[injective-surjective-bijective|전단사]]이고 $|P| = |M|$이다([[number-of-elements-is-unique|원소의 개수의 유일성]]의 (2)). 그러므로 $\mathscr{D}^{\circ} \cap \mathscr{D}_n$ 위에서 $(-1)^{\ell(\lambda)}$의 합은 $0$이다. $\mathscr{D}_n$에 속하는 예외인 분할은 (2)에 의해 $\omega(j) = n$인 $\eta_j$이고, 오각수의 (4)에 의해 그런 $j$는 많아야 하나이다. 있으면 $(-1)^{\ell(\eta_j)} = (-1)^{|j|} = (-1)^j$이다. 두 부분의 합을 더하면 된다([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (7)).
:::

## 예시와 반례

:::example[크기가 $8$인 분할]
항이 서로 다른 $8$의 분할은 여섯 개이고 다음과 같이 짝지어집니다. 왼쪽이 (나), 오른쪽이 (가)입니다.

| $\lambda$ | $a, b$ | $\Phi(\lambda)$ | $a, b$ |
|---|---|---|---|
| $(8)$ | $8, 1$ | $(7, 1)$ | $1, 1$ |
| $(6, 2)$ | $2, 1$ | $(5, 2, 1)$ | $1, 1$ |
| $(5, 3)$ | $3, 1$ | $(4, 3, 1)$ | $1, 2$ |

$8$은 오각수가 아니므로 예외인 분할이 없고, 길이가 짝수인 것과 홀수인 것이 $3$개씩입니다.
:::

:::example[크기가 $7$인 분할]
$(7)$과 $(6, 1)$, $(5, 2)$와 $(4, 2, 1)$이 짝이고 $(4, 3) = \eta_{-2}$가 남습니다. $7 = \omega(-2)$이고, 길이가 짝수인 것은 $(6, 1), (5, 2), (4, 3)$의 $3$개, 홀수인 것은 $(7), (4, 2, 1)$의 $2$개이므로 차는 $1 = (-1)^{-2}$입니다.
:::

:::counterexample[예외인 분할에 한 조작]
$\eta_2 = (3, 2)$에서는 $a = b = \ell = 2$입니다. (가)를 하려고 $2$를 지우면 항이 $3$ 하나만 남아, 앞의 두 항에 $1$씩 더할 수 없습니다. $\eta_{-2} = (4, 3)$에서는 $a = 3$, $b = 2$입니다. (나)를 하면 $(3, 2, 2)$가 되어 같은 항이 생깁니다. 예외를 빼지 않으면 $\Phi$가 $\mathscr{D}$의 원소를 주지 않습니다.
:::

:::counterexample[같은 항이 있는 분할]
$\mathscr{D}$ 밖의 분할에서는 두 조작이 서로 되돌리는 관계가 아닐 수 있습니다. $(2, 2)$에서 가장 작은 항은 $2$이고 처음부터 $1$씩 줄어드는 항은 $1$개입니다. (나)와 같이 첫 항에서 $1$을 빼고 $1$을 붙이면 $(1, 2, 1)$이 되어 항이 큰 것부터 놓이지도 않습니다.
:::

## 확인 질문

:::check[$(7, 6, 5, 2)$에 $\Phi$를 쓰면 무엇이 되는가?]
$a = 2$, $b = 3$이므로 (가)입니다. $2$를 지우고 앞의 두 항에 $1$씩 더하면 $(8, 7, 5)$입니다. 이 분할에서는 가장 작은 항이 $5$이고 비스듬한 줄의 길이가 $2$이므로 (나)이고, 앞의 두 항에서 $1$씩 빼고 $2$를 붙이면 $(7, 6, 5, 2)$로 돌아옵니다.
:::

:::check[$(6, 5, 4)$와 $(7, 6, 5)$ 가운데 예외인 것은 어느 것인가?]
둘 다 $b = \ell = 3$입니다. $(6, 5, 4)$는 $a = 4 = b + 1$이므로 예외이고 $\eta_{-3}$입니다. $(7, 6, 5)$는 $a = 5 = b + 2$이므로 예외가 아닙니다. (나)에 의해 $(6, 5, 4, 3)$과 짝이 됩니다. 두 분할의 크기는 $18$이고 $18$은 오각수가 아닙니다.
:::
