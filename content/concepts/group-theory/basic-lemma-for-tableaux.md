---
title: 타블로와 단어의 기본 보조정리
title_en: Basic lemma for tableaux and words
aliases: [두 타블로의 기본 보조정리, Young alternative]
kind: lemma
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 모양이 λ 인 타블로의 열 부호 합이 글자의 개수가 α 인 단어의 벡터를 0 으로 보내지 않는 것은 같은 열의 두 글자가 그 단어에서 늘 다른 값을 가질 때이고, 그런 단어가 있으면 λ 가 α 를 지배한다. α 가 λ 자신이면 그런 단어는 열 안에서 글자를 옮겨 타블로의 행 번호로 만들 수 있다.
requires: [finite-set, number-of-elements-is-unique, injective-surjective-bijective, function-composition, integer-partition, young-diagram, dominance-order, standard-young-tableau, symmetric-group, cycle-permutation, sign-of-a-permutation, young-permutation-representation, column-sign-operator, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, permutation-representation, span-and-independence-over-a-field, complex-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.10.1. A bit of combinatorics: the Young alternative, Theorem 5.10.1 (p.377), Example 5.10.2 (pp.378–379), Theorem 5.10.1 의 증명 (pp.379–384), Remark 5.10.3 (pp.384–385), Exercise 5.10.2 (p.385); 5.10.2. Algebraic consequences: the sandwich lemmas, Lemma 5.10.5 (p.385), Theorem 5.10.6 (p.386), Corollary 5.10.7 (p.388)"
    checked: original
    note: "출처는 모양이 λ 인 타블로 S 와 모양이 μ 인 타블로 T 에서 S 의 같은 행에 있는 서로 다른 두 수가 T 의 같은 열에 있는 일이 없으면 λ₁ + ⋯ + λ_i ≤ μ₁ + ⋯ + μ_i 이고((b)), λ = μ 이면 rS = cT 인 r ∈ R(S), c ∈ C(T) 가 있다고((c)) 진술하며 이것을 'Young alternative' 라 부른다. S 의 행 번호를 단어 f 로 적으면 (b), (c)가 이 항목의 (2), (3)에 해당한다. 출처는 열의 글자를 S 의 행 번호 순으로 다시 놓아 증명하고, 이 항목은 열마다 글자를 센다. (3)의 π 가 하나뿐이라는 것은 Exercise 5.10.2 (a)에 해당한다. Lemma 5.10.5, Theorem 5.10.6, Corollary 5.10.7 은 (1)의 0 이 되는 쪽, (3), (4)의 첫 등식에 해당하는 말을 행 부분군의 합과 열 부분군의 부호 합을 군환에서 곱한 꼴로 적는다. 예시 '지배하지 않는 $\\lambda = (2, 2)$와 $\\alpha = (3, 1)$'은 Example 5.10.2 (b)와, 예시 '$\\lambda = (3, 2)$에서 $\\pi$를 찾기'는 Example 5.10.2 (c)와 같은 발상이다. 출처의 모양은 (3, 2, 1) 과 (2, 2, 2), 그리고 (3, 2, 1) 둘이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.13 Proof of Theorem 4.36, Lemma 4.40 과 그 증명, Lemma 4.41 과 그 증명 (p.59)"
    checked: original
    note: "출처는 두 타블로의 같은 행과 같은 열에 함께 있는 두 글자를 찾는 논법을 사전식 순서로 쓴다. 첫 행이 길면 'pigeonhole principle' 로, 아니면 행을 하나씩 맞추어 간다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수, $\lambda$는 $n$의 [[integer-partition|분할]], $t$는 [[standard-young-tableau|타블로]]의 뜻의 $\lambda$-타블로이고 $\alpha$는 $n$의 합성열이다. 지배 순서 $\lambda \trianglerighteq \alpha$는 [[dominance-order|지배 순서]]의 것이다. 단어의 집합 $X_\alpha$, 작용 $\sigma \cdot f = f \circ \sigma^{-1}$, 표현 $M^\alpha$와 그 기저 $e_f$는 [[young-permutation-representation|영 부분군과 순열 표현]]의 것이고, 행 번호 $\operatorname{row}_t$, 열 번호 $\operatorname{col}_t$, 열 안정자 $C_t$, 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]]의 것이다. $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이고, $\operatorname{span}_{\mathbb{C}}$은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 이 항목의 $\varkappa_t$는 $M^\alpha$ 위의 것이다.

$f \in X_\alpha$라 하자.

1. ($0$이 아닐 조건) $\varkappa_t e_f \ne 0$인 것은 정확히 $t$의 같은 열에 있는 서로 다른 모든 두 글자 $x$, $y$에서 $f(x) \ne f(y)$일 때이다. 이때 $\varkappa_t e_f$에서 $e_f$의 계수는 $1$이다.
2. (지배) $\varkappa_t e_f \ne 0$이면 $\lambda \trianglerighteq \alpha$이다.
3. (모양과 글자의 개수가 같을 때) $\alpha = \lambda$이고 $\varkappa_t e_f \ne 0$이면 $f = \pi \cdot \operatorname{row}_t$인 $\pi \in C_t$가 정확히 하나 있고
   $$
   \varkappa_t e_f = \operatorname{sgn}(\pi)\,\varkappa_t e_{\operatorname{row}_t}
   $$
   이다.
4. ($\varkappa_t$의 상) $M^\lambda$ 위에서 $\varkappa_t e_{\operatorname{row}_t} \ne 0$이고
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in M^\lambda\} \\
   &\quad = \operatorname{span}_{\mathbb{C}}(\varkappa_t e_{\operatorname{row}_t})
   \end{aligned}
   $$
   이다. $\lambda \trianglerighteq \alpha$가 아니면 $M^\alpha$ 위에서 $\varkappa_t$는 영사상이다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$, $t$ a $\lambda$-tableau and $\alpha$ a weak composition of $n$. The dominance order $\lambda \trianglerighteq \alpha$ is as in its entry. The set of words $X_\alpha$, the action $\sigma \cdot f = f \circ \sigma^{-1}$ and the representation $M^\alpha$ with its basis $e_f$ are as in the entry on Young subgroups; the row numbers $\operatorname{row}_t$, the column numbers $\operatorname{col}_t$, the column stabilizer $C_t$ and the signed column sum $\varkappa_t$ are as in the entry on row and column stabilizers. $\operatorname{sgn}$ is the sign of a permutation, and $\operatorname{span}_{\mathbb{C}}$ is as in the entry on span over a field. In this entry $\varkappa_t$ is the one on $M^\alpha$.

Let $f \in X_\alpha$.

1. (When it is not $0$) $\varkappa_t e_f \ne 0$ exactly when $f(x) \ne f(y)$ for all pairs of distinct entries $x$, $y$ in the same column of $t$. In this case the coefficient of $e_f$ in $\varkappa_t e_f$ is $1$.
2. (Dominance) If $\varkappa_t e_f \ne 0$, then $\lambda \trianglerighteq \alpha$.
3. (When the letter counts equal the shape) If $\alpha = \lambda$ and $\varkappa_t e_f \ne 0$, then there is exactly one $\pi \in C_t$ with $f = \pi \cdot \operatorname{row}_t$, and
   $$
   \varkappa_t e_f = \operatorname{sgn}(\pi)\,\varkappa_t e_{\operatorname{row}_t}.
   $$
4. (Image of $\varkappa_t$) On $M^\lambda$ we have $\varkappa_t e_{\operatorname{row}_t} \ne 0$ and
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in M^\lambda\} \\
   &\quad = \operatorname{span}_{\mathbb{C}}(\varkappa_t e_{\operatorname{row}_t}).
   \end{aligned}
   $$
   If $\lambda \trianglerighteq \alpha$ does not hold, then $\varkappa_t$ is the zero map on $M^\alpha$.
:::

## 직관

$n$명이 $\alpha_i$명씩 $i$번 방에 나뉘어 있고, 타블로 $t$의 열은 서로 같은 방에 있으면 안 되는 사람들의 줄이라고 합시다. 같은 줄의 두 사람이 한 방에 있으면, 둘을 바꾸어도 방 배정이 그대로이므로 $\varkappa_t$가 그 배정의 벡터를 $0$으로 만듭니다. 살아남는 배정은 줄마다 모두 다른 방에 있는 배정입니다.

그런 배정이 있으려면 처음 $i$개의 방에는 줄마다 많아야 $i$명이 들어갑니다. 줄의 길이가 $i$보다 짧으면 그 길이가 한도입니다. 이 한도를 모두 더한 것이 영 그림의 처음 $i$행의 칸의 개수이므로 $\alpha_1 + \cdots + \alpha_i \le \lambda_1 + \cdots + \lambda_i$입니다. 이것이 (2)입니다. $\alpha = \lambda$이면 한도가 어디서나 꽉 차므로, 줄마다 $1$번 방부터 줄의 길이 번 방까지 정확히 한 명씩 들어 있어야 합니다. 그러면 줄 안에서 자리만 바꾸어 "행 번호가 곧 방 번호"인 배정으로 만들 수 있습니다. 이것이 (3)입니다.

그래서 $M^\lambda$ 전체가 $\varkappa_t$ 아래에서 한 벡터의 상수배로 줄어듭니다. 큰 공간에서 한 줄기만 남긴다는 이 사실이 기약 표현을 골라내는 도구가 됩니다.

## 증명

:::idea
같은 열의 두 글자가 단어에서 같은 값이면 그 호환이 $e_f$를 고정하므로 부호 합이 $0$이다. 값이 모두 다르면 열마다 값이 $i$ 이하인 글자는 많아야 $\min(i, \lambda'_j)$개이고, 이것을 열에 대해 더하면 지배 부등식이 나온다. $\alpha = \lambda$이면 모든 부등식이 등식이 된다.
:::

:::hint
$\varkappa_t e_f = \sum_{\pi \in C_t} \operatorname{sgn}(\pi) e_{\pi \cdot f}$이다. 같은 열의 값이 모두 다를 때 $\pi \cdot f = f$인 $\pi \in C_t$는 무엇뿐인가?
:::

:::hint
$t$의 $j$열에는 글자가 $\lambda'_j$개 있다. 그 가운데 $f$의 값이 $i$ 이하인 것은 많아야 몇 개인가? 영 그림의 열마다 센 합을 떠올린다.
:::

:::hint
$\alpha = \lambda$일 때 $j$열에서 $f$의 값이 $i$인 글자의 개수를, 값이 $i$ 이하인 개수와 $i - 1$ 이하인 개수의 차로 구한다.
:::

:::proof
$\pi \in C_t$이면 $M^\alpha$에서 $\pi$는 $e_f$를 $e_{\pi \cdot f}$로 보내므로
$$
\varkappa_t e_f = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\pi \cdot f}
$$
이다.

**(1)의 증명.** $t$의 같은 열에 있는 서로 다른 글자 $x$, $y$에서 $f(x) = f(y)$라 하자. $\tau = (x\ y)$이면 $f \circ \tau = f$이므로 $\tau \cdot f = f$이고 $e_f$는 $\tau$로 변하지 않는다. 행 안정자와 열 안정자, 열 부호 합의 (5)에 의해 $\tau \in C_t$이고 $\varkappa_t e_f = 0$이다. 거꾸로 같은 열의 서로 다른 두 글자에서 $f$의 값이 늘 다르다고 하자. $\pi \in C_t$이고 $\pi \cdot f = f$이면 영 부분군과 순열 표현의 (2)에 의해 모든 $x$에서 $f(\pi(x)) = f(x)$이고, $\pi(x)$와 $x$는 같은 열에 있으므로 $\pi(x) = x$이다. 따라서 $\pi \cdot f = f$인 $\pi \in C_t$는 $e$뿐이고, 위의 합에서 $e_f$의 계수는 $\operatorname{sgn}(e) = 1$이다. 특히 $\varkappa_t e_f \ne 0$이다.

**세는 말.** 아래의 두 증명에서 $\varkappa_t e_f \ne 0$이라 하고, $0$ 이상인 정수 $i$와 $1 \le j \le \lambda_1$인 $j$에 대하여 $t$의 $j$열에 있고 $f(x) \le i$인 글자 $x$의 개수를 $a_{i,j}$라 하자. $j$열의 글자는 $\lambda'_j$개이고 (1)에 의해 그 위에서 $f$의 값은 모두 다른 자연수이므로 $a_{i,j} \le \min(i, \lambda'_j)$이다.

**(2)의 증명.** $i$가 자연수라 하자. $f(x) \le i$인 글자 $x$는 모두 $\alpha_1 + \cdots + \alpha_i$개이고($\alpha$의 길이보다 뒤의 항은 $0$으로 읽는다), 글자마다 열이 하나이므로 [[young-diagram|영 그림과 켤레 분할]]의 (5)에 의해
$$
\begin{aligned}
\alpha_1 + \cdots + \alpha_i &= \sum_{j=1}^{\lambda_1} a_{i,j} \\
&\le \sum_{j=1}^{\lambda_1} \min(i, \lambda'_j) \\
&= \lambda_1 + \cdots + \lambda_i
\end{aligned}
$$
이다. $i$는 임의이므로 $\lambda \trianglerighteq \alpha$이다.

**(3)의 증명.** $\alpha = \lambda$이면 위의 부등식의 양 끝이 모든 자연수 $i$에서 같다. 항마다 $a_{i,j} \le \min(i, \lambda'_j)$이므로 모든 $j$에서 $a_{i,j} = \min(i, \lambda'_j)$이고, $i = 0$에서도 양쪽이 $0$이다. 따라서 $i \ge 1$일 때 $j$열에서 $f$의 값이 $i$인 글자의 개수 $a_{i,j} - a_{i-1,j}$는 $i \le \lambda'_j$이면 $1$, $i > \lambda'_j$이면 $0$이다.

$(i, j) \in [\lambda]$이면 $1 \le j \le \lambda_1$이고 $i \le \lambda'_j$이므로(영 그림과 켤레 분할의 (3)의 (i)), $j$열에 있고 $f(x) = i$인 글자 $x$가 정확히 하나 있다. 그 $x$를 $\pi(t(i, j))$로 정하면 함수 $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$을 얻는다. $x = \pi(t(i, j))$이면 $i = f(x)$이고 $j = \operatorname{col}_t(x)$이므로 $\pi$는 단사이고, [[finite-set|유한집합]]에서 자신으로 가는 단사이므로 전단사이다. 곧 $\pi \in S_n$이다. $\operatorname{col}_t(\pi(t(i, j))) = j = \operatorname{col}_t(t(i, j))$이므로 $\pi \in C_t$이다. 또 $f(\pi(t(i, j))) = i = \operatorname{row}_t(t(i, j))$이므로 $f \circ \pi = \operatorname{row}_t$이고, $f = \operatorname{row}_t \circ \pi^{-1} = \pi \cdot \operatorname{row}_t$이다.

$\pi_1 \in C_t$에서도 $f = \pi_1 \cdot \operatorname{row}_t$이면 $\pi_1^{-1}\pi$는 $\operatorname{row}_t$를 고정하므로 $R_t \cap C_t$의 원소이고, 행 안정자와 열 안정자, 열 부호 합의 (1)에 의해 $\pi_1 = \pi$이다. 같은 항목의 (3)에 의해, $\pi$를 작용시킨 뒤 $\varkappa_t$를 적용하는 것은 $\varkappa_t$에 $\operatorname{sgn}(\pi)$를 곱한 것이다. $e_f$는 $e_{\operatorname{row}_t}$에 $\pi$를 작용시킨 벡터이므로 $\varkappa_t e_f = \operatorname{sgn}(\pi)\,\varkappa_t e_{\operatorname{row}_t}$이다.

**(4)의 증명.** $t$의 같은 열에 있는 서로 다른 두 글자는 행이 다르므로 (1)에 의해 $\varkappa_t e_{\operatorname{row}_t} \ne 0$이다. $M^\lambda$의 원소는 $e_f$($f \in X_\lambda$)들의 일차결합이고, (3)에 의해 $\varkappa_t e_f$는 $0$이거나 $\varkappa_t e_{\operatorname{row}_t}$의 $\pm 1$배이므로 상은 $\operatorname{span}_{\mathbb{C}}(\varkappa_t e_{\operatorname{row}_t})$에 포함된다. 거꾸로 $c \in \mathbb{C}$이면 $c\,\varkappa_t e_{\operatorname{row}_t} = \varkappa_t(c\,e_{\operatorname{row}_t})$는 상에 속한다. $\lambda \trianglerighteq \alpha$가 아니면 (2)에 의해 모든 $f \in X_\alpha$에서 $\varkappa_t e_f = 0$이고, $e_f$들이 $M^\alpha$를 생성하므로 $\varkappa_t$는 영사상이다.
:::

## 예시와 반례

:::example[$\lambda = (3, 2)$에서 $\pi$를 찾기]
$$
t = \begin{array}{ccc} 1 & 3 & 5 \\ 2 & 4 & \end{array}
$$
라 하면 $\operatorname{row}_t = 12121$입니다. $f = 21121 \in X_\lambda$라 합시다. 첫째 열의 글자 $1$, $2$에서 값이 $2$, $1$이고, 둘째 열의 $3$, $4$에서 값이 $1$, $2$이므로 (1)의 조건이 성립합니다. 첫째 열에서 값이 $1$인 글자는 $2$, 값이 $2$인 글자는 $1$이므로 $\pi(1) = 2$, $\pi(2) = 1$이고 나머지는 고정됩니다. 곧 $\pi = (1\ 2)$이고, $\varkappa_t e_f = -\varkappa_t e_{\operatorname{row}_t}$입니다.
:::

:::example[지배하지 않는 $\lambda = (2, 2)$와 $\alpha = (3, 1)$]
$2 < 3$이므로 $(2, 2)$는 $(3, 1)$을 지배하지 않습니다. 모양이 $(2, 2)$인 타블로에는 칸이 둘인 열이 둘 있습니다. $X_{(3, 1)}$의 단어에서 글자 $2$는 한 번만 나오므로, 글자 $2$가 놓이지 않은 열에서는 두 값이 모두 $1$입니다. 그래서 $M^{(3, 1)}$ 위에서 $\varkappa_t$는 모든 $e_f$를 $0$으로 보냅니다.
:::

:::counterexample[상이 $1$차원이 아닌 $\lambda = (3, 1)$과 $\alpha = (2, 2)$]
$t$의 첫째 행이 $1, 2, 3$이고 둘째 행이 $4$이면 $C_t = \{e, (1\ 4)\}$입니다. $M^{(2, 2)}$에서
$$
\begin{aligned}
\varkappa_t e_{1122} &= e_{1122} - e_{2121}, \\
\varkappa_t e_{1212} &= e_{1212} - e_{2211}
\end{aligned}
$$
이고 이 둘은 일차독립입니다. $(3, 1) \trianglerighteq (2, 2)$이지만 두 분할이 다르므로 (4)의 첫 문장은 여기에 쓸 수 없습니다. 상이 한 벡터로 생성된다는 것은 모양과 글자의 개수가 같을 때의 말입니다.
:::

## 확인 질문

:::check[$\lambda \trianglerighteq \alpha$이면 모든 $f \in X_\alpha$에서 $\varkappa_t e_f \ne 0$인가?]
아닙니다. 위의 $t$와 $\alpha = (2, 2)$에서 $f = 1221$이면 같은 열의 글자 $1$과 $4$에서 값이 모두 $1$이므로 $\varkappa_t e_f = 0$입니다. (2)는 $0$이 아닌 것이 있으면 지배한다는 한 방향의 말이고, 단어 하나하나는 (1)로 따집니다.
:::

:::check[$\lambda = (1^n)$이면 (1)을 만족하는 $f$는 어떤 단어인가?]
열이 하나뿐이므로 $f$의 값이 모두 달라야 합니다. 곧 $\alpha$의 모든 항이 $1$ 이하여야 합니다. $\lambda = (n)$이면 열마다 칸이 하나이므로 조건이 없고, 모든 $f$에서 $\varkappa_t e_f = e_f$입니다.
:::
