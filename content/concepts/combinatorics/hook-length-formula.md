---
title: 훅 길이 공식
title_en: Hook Length Formula
aliases: [갈고리 길이 공식, 표준 타블로의 개수와 훅 길이, 프레임–로빈슨–스롤 공식, hook length formula, hook-length formula, Frame–Robinson–Thrall formula]
kind: theorem
field: combinatorics
msc: ["05E10", "05A15"]
level: undergrad
summary: "모양이 λ 인 표준 타블로의 개수는 n 의 계승을 모든 칸의 훅 길이의 곱으로 나눈 수이다. 한 행의 훅 길이의 곱과 표준 타블로의 개수의 곱 공식을 이어 증명하고, 훅 길이의 곱이 n 의 계승을 나눈다는 것과 칸을 뗄 때의 등식을 얻는다."
requires: [integer-partition, young-diagram, standard-young-tableau, hook-lengths-in-a-row, determinantal-count-of-standard-tableaux, factorial, factorial-from-zero, real-number-arithmetic, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, prime-number, euclids-lemma]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Theorem 5.2.8 (pp.269–270), Example 5.2.9 (p.270), Exercise 5.2.4 (p.271); 5.12.3. A stronger quasi-idempotence, Remark 5.12.13 (p.419); 5.24. Appendix: Young’s proof of the hook length formula (pp.665–698)"
    checked: original
    note: "(1)은 Theorem 5.2.8 이다. 출처는 영의 증명을 5.24 절에 싣고, 다른 증명이 있는 책의 목록을 p.270 에 적는다. 이 항목은 Exercise 5.2.4 가 묻는 길, 곧 곱 공식(Theorem 5.2.10)과 이 공식이 동치라는 길로 간다. 공식의 오른쪽이 정수라는 것이 바로 보이지 않는다는 말도 출처에 있다('in general, it is far from obvious'). (2)는 그것을 진술로 적은 것이다. Remark 5.12.13 은 n! 을 표준 타블로의 개수로 나눈 수가 훅 길이의 곱과 같다고 적으며, (2)와 같은 말이다. Example 5.2.9 는 분할 (3, 2) 에서 훅 길이를 모두 적어 5 를 얻는 예이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.17 The hook length formula, Theorem 4.53 (p.64)"
    checked: original
    note: "출처는 같은 식을 대칭군의 기약 표현 V_λ 의 차원으로 진술한다. 증명은 l_j 로 쓴 식 (5)에서 첫 행의 인수를 훅 길이로 읽고 첫 행을 지우는 귀납이다. 이 항목은 표준 타블로의 개수로 진술하고 모든 행을 한꺼번에 곱한다."
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "Introduction, 식 (HLF), (BR), (BRHL) (p.1); 1. Definitions and notations 의 분할 (3, 2, 2) 의 계산 (p.3); 2.1. The algebraic setup, 식 (1), (2) (pp.3–4)"
    checked: original
    note: "(1)이 출처의 (HLF)이고 (3)은 출처의 (BRHL)을 두 쪽에 n 을 곱해 다시 쓴 것이다. 2.1절의 식 (1)은 같은 등식을 n! 을 훅 길이의 곱으로 나눈 꼴로 적은 것이고, (2)는 그것을 비의 합이 1 이라는 꼴로 고친 것이다. 출처는 (BRHL)을 먼저 증명하면 (HLF)가 귀납으로 나온다는 순서로 적는다. 이 항목은 (1)을 먼저 얻고 (3)을 따름으로 읽는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이고 $\lambda$는 $n$의 [[integer-partition|분할]]이다. 영 그림 $[\lambda]$와 떼어 낼 수 있는 칸 $c$, $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]]의 것이고, $f^\lambda$는 모양이 $\lambda$인 [[standard-young-tableau|표준 타블로의 개수]], $\operatorname{h}_\lambda(d)$는 칸 $d \in [\lambda]$의 [[hook-lengths-in-a-row|훅 길이]]이다. 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 $\mathbb{R}$에서 쓴 것이고 빈 집합 위의 곱은 $1$이다.
$$
H(\lambda) = \prod_{d \in [\lambda]} \operatorname{h}_\lambda(d)
$$
로 둔다(이 기호는 이 항목에서만 쓴다). 훅 길이는 $1$ 이상인 정수이므로 $H(\lambda)$는 양의 정수이고, $H(\emptyset) = 1$이다. 다음이 성립한다.

1. (훅 길이 공식)
   $$
   f^\lambda = \frac{n!}{\prod_{d \in [\lambda]} \operatorname{h}_\lambda(d)}
   $$
2. (나누어떨어짐) $H(\lambda)$는 정수에서 $n!$을 나눈다.
3. (칸을 뗄 때의 등식) $n \ge 1$이면
   $$
   \sum_{c} \frac{H(\lambda)}{H(\lambda - c)} = n
   $$
   이다. 합은 $\lambda$에서 떼어 낼 수 있는 칸 $c$ 전체에 걸친 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.
:::

:::english
Let $n$ be a non-negative integer and $\lambda$ a partition of $n$. The Young diagram $[\lambda]$, removable cells $c$ and $\lambda - c$ are those of Young diagrams, $f^\lambda$ is the number of standard tableaux of shape $\lambda$, and $\operatorname{h}_\lambda(d)$ is the hook length of a cell $d \in [\lambda]$. Factorials are taken from zero on. Products are products over finite sets taken in $\mathbb{R}$, and the product over the empty set is $1$. Put
$$
H(\lambda) = \prod_{d \in [\lambda]} \operatorname{h}_\lambda(d)
$$
(this symbol is used only in this entry). Hook lengths are integers $\ge 1$, so $H(\lambda)$ is a positive integer, and $H(\emptyset) = 1$. The following hold.

1. (Hook length formula)
   $$
   f^\lambda = \frac{n!}{\prod_{d \in [\lambda]} \operatorname{h}_\lambda(d)}
   $$
2. (Divisibility) $H(\lambda)$ divides $n!$ in the integers.
3. (The identity for removing a cell) If $n \ge 1$, then
   $$
   \sum_{c} \frac{H(\lambda)}{H(\lambda - c)} = n.
   $$
   The sum is over all removable cells $c$ of $\lambda$.
:::

## 직관

칸에 $1$부터 $n$까지를 아무렇게나 적는 방법은 $n!$가지입니다. 그 가운데 표준인 것은, 어느 칸에서 보아도 그 칸의 글자가 자기 훅 안에서 가장 작은 것입니다. 이웃한 칸은 훅에 들어 있으니 이 조건이면 행과 열을 따라 커지고, 거꾸로 표준이면 오른쪽과 아래쪽의 글자는 모두 더 큽니다.

칸 하나만 생각하면, 훅 길이가 $h$일 때 그 칸의 글자가 훅에서 가장 작은 타블로는 전체의 $\frac{1}{h}$입니다. 훅의 $h$개의 칸 가운데 어디에 가장 작은 글자가 있는지는 고르게 나뉘기 때문입니다. 훅 길이 공식은 마치 칸마다의 조건이 서로 아무 영향도 주지 않는 것처럼 이 비율을 모두 곱해도 된다고 말합니다.

그러나 이것은 증명이 아닙니다. 칸마다의 조건은 서로 영향을 주고, 아래의 반례에서 보듯이 두 칸만 떼어 놓고 곱하면 틀립니다. 모든 칸을 곱했을 때만 맞는 까닭을 이 설명은 주지 않습니다. 증명은 다른 길로 갑니다. 표준 타블로의 개수를 $l_i$로 쓴 [[determinantal-count-of-standard-tableaux|곱 공식]]이 이미 있으므로, 거기에 있는 계승과 차를 행마다 묶어 훅 길이로 읽기만 하면 됩니다.

## 증명

:::idea
한 행의 훅 길이의 곱은 $l_i!$을 아래 행들과의 차의 곱으로 나눈 것이다. 이것을 모든 행에 대하여 곱하면 곱 공식의 분모와 분자가 나온다.
:::

:::hint
곱 공식의 차의 곱 $\prod_{i < j} (l_i - l_j)$를 $i$마다 묶어 보아라.
:::

:::proof
**(1)의 증명.** $m = \max(1, \ell(\lambda))$, $J = \{1, \dots, m\}$으로 두고, $i \in J$마다 $l_i = \lambda_i + m - i$, $J_i = \{k \in J : k > i\}$로 둔다. $[\lambda]$의 칸의 행 번호는 $\ell(\lambda)$ 이하이므로 $J$에 속한다. 칸을 행으로 나누어 곱하면(가환환 값의 유한집합 위의 곱의 (7)) 한 행의 훅 길이의 (5)에 의해
$$
\begin{aligned}
H(\lambda) &= \prod_{i \in J} \prod_{j=1}^{\lambda_i} \operatorname{h}_\lambda(i, j) \\
&= \prod_{i \in J} \frac{l_i!}{\prod_{k \in J_i} (l_i - l_k)} \\
&= \frac{\prod_{i \in J} l_i!}{\prod_{(i, k) \in \Delta} (l_i - l_k)}
\end{aligned}
$$
이다. 여기서 $\Delta = \{(i, k) \in J \times J : i < k\}$이고, 마지막 등식은 분자와 분모를 따로 곱한 뒤(같은 항목의 (4)의 (i)) 분모에서 $\Delta$를 첫째 성분으로 나눈 것을 거꾸로 읽은 것이다. 곱 공식의 (1)에 의해 오른쪽은 $\frac{n!}{f^\lambda}$이다. $f^\lambda \ge 1$이고 $H(\lambda) \ge 1$이므로 $f^\lambda = \frac{n!}{H(\lambda)}$이다.

**(2)의 증명.** (1)에 의해 $n! = f^\lambda \cdot H(\lambda)$이고 $f^\lambda$는 정수이다.

**(3)의 증명.** 표준 타블로의 개수의 (2)의 (iii)에 (1)을 $\lambda$와 $\lambda - c$에서 쓰면
$$
\frac{n!}{H(\lambda)} = \sum_{c} \frac{(n - 1)!}{H(\lambda - c)}
$$
이다. 양쪽에 $\frac{H(\lambda)}{(n - 1)!}$을 곱하면 왼쪽은 $n$이 된다([[factorial-from-zero|0부터의 계승]]의 (1)).
:::

## 예시와 반례

:::example[분할 (4, 3, 1) 의 표준 타블로는 70개이다]
칸마다 훅 길이를 적으면
$$
\begin{array}{cccc} 6 & 4 & 3 & 1 \\ 4 & 2 & 1 \\ 1 \end{array}
$$
이고 곱은 $72 \cdot 8 \cdot 1 = 576$입니다. $n = 8$이므로 $f^{(4, 3, 1)} = \frac{40320}{576} = 70$입니다.
:::

:::example[분할 (4, 2, 1) 에서 칸을 떼는 등식]
$(4, 2, 1)$의 훅 길이는 $1$행이 $6, 4, 2, 1$, $2$행이 $3, 1$, $3$행이 $1$이므로 $H = 48 \cdot 3 = 144$입니다. 한 칸을 떼면 $(3, 2, 1)$, $(4, 1, 1)$, $(4, 2)$이고 훅 길이의 곱은 차례로 $45$, $72$, $80$입니다. 따라서
$$
\begin{aligned}
&\frac{144}{45} + \frac{144}{72} + \frac{144}{80} \\
&\quad = \frac{16}{5} + 2 + \frac{9}{5} = 7
\end{aligned}
$$
입니다. 더하는 수 하나하나는 정수가 아닐 수 있습니다.
:::

:::counterexample[칸마다의 조건은 따로 떼어 곱할 수 없다]
$\lambda = (2, 2)$의 타블로 $24$개를 봅니다. $(1, 2)$의 글자가 그 아래 $(2, 2)$의 글자보다 작은 것은 절반인 $12$개이고, $(2, 1)$의 글자가 그 오른쪽 $(2, 2)$의 글자보다 작은 것도 $12$개입니다. 두 조건이 서로 영향을 주지 않는다면 둘 다 만족하는 것은 $24$의 $\frac{1}{4}$인 $6$개여야 합니다. 그러나 둘 다 만족한다는 것은 세 칸 $(1, 2)$, $(2, 1)$, $(2, 2)$ 가운데 $(2, 2)$의 글자가 가장 크다는 것이므로 $24$의 $\frac{1}{3}$인 $8$개입니다. 여기에 $(1, 1)$의 조건까지 더하면 표준 타블로 $2$개가 남고, 이것은 $24 \cdot \frac{1}{3} \cdot \frac{1}{2} \cdot \frac{1}{2} = 2$와 맞습니다.
:::

## 확인 질문

:::check[분할 (3, 3, 3) 의 표준 타블로는 몇 개인가요?]
훅 길이는 $1$행이 $5, 4, 3$, $2$행이 $4, 3, 2$, $3$행이 $3, 2, 1$이고 곱은 $60 \cdot 24 \cdot 6 = 8640$입니다. 따라서 $\frac{9!}{8640} = \frac{362880}{8640} = 42$개입니다.
:::

:::check[공식만 보고 f^λ 가 켤레 분할에서 같다는 것을 알 수 있나요?]
알 수 있습니다. 한 행의 훅 길이의 (1)의 (ii)에 의해 $(i, j)$의 훅 길이는 켤레 분할에서 $(j, i)$의 훅 길이와 같습니다. 그러므로 두 분할의 훅 길이의 곱은 같은 수들을 다른 순서로 곱한 것입니다.
:::

:::check[p 가 소수이고 λ₁ + ℓ(λ) − 1 < p ≤ n 이면 p 는 f^λ 를 나누나요?]
나눕니다. $\lambda_1 + \ell(\lambda) - 1$은 가장 큰 훅 길이이므로 모든 훅 길이는 $1$ 이상이고 $p$보다 작아 $p$로 나누어떨어지지 않습니다. 그래서 [[euclids-lemma|유클리드 보조정리]]에 의해 $p$는 그 곱 $H(\lambda)$를 나누지 않습니다. $p \le n$이므로 $p$는 $n! = f^\lambda H(\lambda)$를 나누고, 다시 유클리드 보조정리에 의해 $f^\lambda$를 나눕니다. 위의 $(4, 3, 1)$에서는 가장 큰 훅 길이가 $6$이고 $n = 8$이며, 실제로 $70 = 7 \cdot 10$입니다.
:::
