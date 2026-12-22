---
title: 쐐기곱의 성질
title_en: Properties of the Wedge Product
aliases: [쐐기곱의 결합법칙, 쐐기곱의 반대칭, associativity of the wedge product, graded commutativity of the wedge product]
kind: theorem
field: linear-algebra
msc: ["15A75"]
level: undergrad
summary: 쐐기곱은 결합법칙을 만족하고, k-교대형식과 l-교대형식의 순서를 바꾸면 −1 의 kl제곱이 곱해진다. 그래서 k 가 홀수이면 자기 자신과의 쐐기곱은 0 이지만, 짝수이면 그렇지 않을 수 있다. 여러 개를 이어 곱할 때는 괄호를 쓰지 않아도 된다.
requires: [set-operations, number-of-elements-is-unique, injective-surjective-bijective, number-of-subsets-of-given-size, sum-over-a-finite-set, power-of-a-real-number, recursion-theorem, mathematical-induction, alternating-form, basis-of-alternating-forms, wedge-product]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, Exercise 3, 4, 5, p.20; 1. Forms on Rn, 1절 What is a form?, pp.3–5"
    checked: original
    note: "연습문제 3 이 (2), 연습문제 5 가 (1)이다. 출처의 쐐기곱은 치환 전체에 부호를 붙여 평균을 낸 Alt 와 상수 C_{k,ℓ} 로 정의되고, 결합법칙은 상수가 C_{k,ℓ}C_{k+ℓ,m} = C_{ℓ,m}C_{k,ℓ+m} 을 만족할 때를 묻는다. 출처는 막히면 Guillemin 과 Pollack 의 책 156쪽을 보라고 적는다. 이 항목은 세 묶음으로 나누는 방법 위의 합으로 양변을 같게 만든다. 1장 1절은 ℝⁿ 의 형식의 곱에 대해 결합법칙을 규칙으로 두고, (I, J) 를 (J, I) 로 바꿀 때의 부호로 (−1)^{kℓ} 을 얻는다. 같은 절의 dx^i ∧ dx^i = 0 은 (3)의 k = 1 인 경우이고, 되풀이되는 번호가 있으면 곱이 0 이라는 말과 dx^1 ∧ dx^2 ∧ dx^1 = 0 의 계산(p.4)은 확인 질문 '양쪽에 같은 1-교대형식'에서 β 가 1-교대형식인 경우와 같은 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $k$, $l$, $m$은 $0$ 이상인 정수이다. $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$, $\gamma \in \operatorname{Alt}^m(\mathbb{R}^n)$이라 하자. $\operatorname{Alt}^k(\mathbb{R}^n)$은 [[alternating-form|교대형식]], $dx_I$는 [[basis-of-alternating-forms|교대형식의 기저]], $\alpha \wedge \beta$는 [[wedge-product|쐐기곱]]의 것이다.

**여러 형식의 쐐기곱.** $r$이 자연수이고 $1 \le s \le r$인 $s$마다 $0$ 이상인 정수 $k_s$와 $\alpha_s \in \operatorname{Alt}^{k_s}(\mathbb{R}^n)$이 정해져 있다고 하자. $\alpha_1 \wedge \cdots \wedge \alpha_r$을 다음과 같이 [[recursion-theorem|재귀적으로]] 정한다. $r = 1$이면 $\alpha_1$이고, $1 \le s < r$이면
$$
\begin{aligned}
&\alpha_1 \wedge \cdots \wedge \alpha_{s+1} \\
&\quad = (\alpha_1 \wedge \cdots \wedge \alpha_s) \wedge \alpha_{s+1}
\end{aligned}
$$
이다. 이것은 $\operatorname{Alt}^{k_1 + \cdots + k_r}(\mathbb{R}^n)$의 원소이다.

다음이 성립한다.

1. (결합법칙) $(\alpha \wedge \beta) \wedge \gamma = \alpha \wedge (\beta \wedge \gamma)$이다.
2. (순서 바꾸기) $\alpha \wedge \beta = (-1)^{kl}\,\beta \wedge \alpha$이다.
3. ($k$가 홀수일 때) $k$가 홀수이면 $\alpha \wedge \alpha = 0$이다.
4. ($k$가 짝수인 예) $\mathbb{R}^4$에서 $\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$라 하면
   $$
   \begin{aligned}
   \omega \wedge \omega &= 2\,dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4 \\
   &\ne 0
   \end{aligned}
   $$
   이다.
5. (묶는 방법) $1 \le s < r$이면
   $$
   \begin{aligned}
   &(\alpha_1 \wedge \cdots \wedge \alpha_s) \\
   &\qquad \wedge (\alpha_{s+1} \wedge \cdots \wedge \alpha_r) \\
   &\quad = \alpha_1 \wedge \cdots \wedge \alpha_r
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $k, l, m \ge 0$ integers, and $\alpha \in \operatorname{Alt}^k(\mathbb{R}^n)$, $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$, $\gamma \in \operatorname{Alt}^m(\mathbb{R}^n)$. For $\alpha_s \in \operatorname{Alt}^{k_s}(\mathbb{R}^n)$ ($1 \le s \le r$) the product $\alpha_1 \wedge \cdots \wedge \alpha_r$ is defined recursively: it is $\alpha_1$ if $r = 1$, and $\alpha_1 \wedge \cdots \wedge \alpha_{s+1} = (\alpha_1 \wedge \cdots \wedge \alpha_s) \wedge \alpha_{s+1}$ for $1 \le s < r$. It is an element of $\operatorname{Alt}^{k_1 + \cdots + k_r}(\mathbb{R}^n)$. (1) $(\alpha \wedge \beta) \wedge \gamma = \alpha \wedge (\beta \wedge \gamma)$. (2) $\alpha \wedge \beta = (-1)^{kl}\,\beta \wedge \alpha$. (3) If $k$ is odd, then $\alpha \wedge \alpha = 0$. (4) In $\mathbb{R}^4$ let $\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$. Then $\omega \wedge \omega = 2\,dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4 \ne 0$. (5) If $1 \le s < r$, then $(\alpha_1 \wedge \cdots \wedge \alpha_s) \wedge (\alpha_{s+1} \wedge \cdots \wedge \alpha_r) = \alpha_1 \wedge \cdots \wedge \alpha_r$.
:::

## 직관

세 형식을 곱한다는 것은 벡터들을 세 묶음으로 나누어 $\alpha$, $\beta$, $\gamma$에 차례로 주는 일입니다. $(\alpha \wedge \beta) \wedge \gamma$는 먼저 $\gamma$의 몫을 떼고 나머지를 둘로 나누며, $\alpha \wedge (\beta \wedge \gamma)$는 먼저 $\alpha$의 몫을 뗍니다. 어느 쪽이든 마지막에 남는 것은 같은 세 묶음입니다. 부호를 정하는 역전의 수도 묶음 사이마다 센 것을 더한 값이라 같습니다. 그래서 결합법칙이 성립합니다.

순서를 바꾸면 $\alpha$의 벡터 $k$개와 $\beta$의 벡터 $l$개 사이의 $kl$개 쌍에서 앞뒤가 모두 뒤집힙니다. 역전이던 쌍은 역전이 아니게 되고 역전이 아니던 쌍은 역전이 되므로 부호가 $(-1)^{kl}$만큼 달라집니다. $k$와 $l$이 모두 홀수일 때만 부호가 바뀝니다.

## 증명

:::idea
결합법칙은 양변을 $\{1, \dots, k + l + m\}$을 크기가 $k$, $l$, $m$인 세 부분으로 나누는 방법 위의 같은 합으로 쓴다. 순서 바꾸기는 $J$와 $J^c$의 역할을 맞바꾸고 역전의 수를 견준다. 나머지는 이 둘에서 따라 나온다.
:::

:::hint
세 부분 $A$, $B$, $C$로 나누었을 때 $\operatorname{inv}(A \cup B, C) + \operatorname{inv}(A, B)$와 $\operatorname{inv}(A, B \cup C) + \operatorname{inv}(B, C)$를 각각 펼쳐 본다.
:::

:::hint
(3)은 (2)에서 $\beta = \alpha$로 둔다. $k$가 홀수이면 $k^2$도 홀수이다.
:::

:::proof
**정의가 뜻을 갖는다는 것.** $d \ge 0$인 정수와 $\delta \in \operatorname{Alt}^d(\mathbb{R}^n)$의 순서쌍 $(d, \delta)$ 전체의 집합을 $X$라 하자. 자연수 $s$와 $(d, \delta) \in X$에 대하여 $s < r$이면 $(d + k_{s+1},\ \delta \wedge \alpha_{s+1})$을, $s \ge r$이면 $(d, \delta)$를 값으로 하는 함수 $\mathbb{N} \times X \to X$가 있다(쐐기곱의 (2)). [[recursion-theorem|재귀 정리]]를 이 함수와 처음 값 $(k_1, \alpha_1)$에 쓰면 $s \le r$에서 $s$번째 값의 둘째 좌표가 $\alpha_1 \wedge \cdots \wedge \alpha_s$이고 첫째 좌표는 $k_1 + \cdots + k_s$이다.

**(1)** $N = k + l + m$이라 하자. $N = 0$이면 실수의 곱셈의 결합법칙이다. $N \ge 1$이라 하고 $v_1, \dots, v_N \in \mathbb{R}^n$이라 하자. $T$를 $\{1, \dots, N\}$의 부분집합의 순서 있는 세쌍 $(A, B, C)$로서 두 개씩 서로소이고 합집합이 $\{1, \dots, N\}$이며 $|A| = k$, $|B| = l$, $|C| = m$인 것 전체의 집합이라 하고
$$
\begin{aligned}
&\varepsilon(A, B, C) = \operatorname{inv}(A, B) \\
&\qquad + \operatorname{inv}(A, C) + \operatorname{inv}(B, C)
\end{aligned}
$$
로 두자. 양변의 $v_1, \dots, v_N$에서의 값이 모두
$$
\begin{aligned}
&\sum_{(A, B, C) \in T} (-1)^{\varepsilon(A, B, C)} \\
&\qquad\quad \cdot \alpha(v_A)\,\beta(v_B)\,\gamma(v_C)
\end{aligned}
$$
라는 것을 보인다.

*왼쪽.* 쐐기곱의 정의에 의해 왼쪽의 값은 $D \in \mathscr{P}_{k+l}(\{1, \dots, N\})$에 대한 $(-1)^{\operatorname{inv}(D, D^c)} (\alpha \wedge \beta)(v_D)\,\gamma(v_{D^c})$의 합이다. [[wedge-product|쐐기곱]]의 (3)에 의해 $(\alpha \wedge \beta)(v_D)$는 $A \in \mathscr{P}_k(D)$에 대한 $(-1)^{\operatorname{inv}(A, D - A)} \alpha(v_A)\,\beta(v_{D - A})$의 합이다. $B = D - A$, $C = D^c$라 하면 $(A, B, C) \in T$이고, 쐐기곱의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{inv}(D, C) + \operatorname{inv}(A, B) \\
&\quad = \operatorname{inv}(A, C) + \operatorname{inv}(B, C) \\
&\qquad + \operatorname{inv}(A, B)
\end{aligned}
$$
이므로 부호의 지수는 $\varepsilon(A, B, C)$이다. $D$를 정하면 $A \in \mathscr{P}_k(D)$와, $A \cup B = D$인 $(A, B, C) \in T$가 $B = D - A$, $C = D^c$로 하나씩 짝지어진다. 따라서 $(A, B, C)$를 $A \cup B$로 보내는 함수 $T \to \mathscr{P}_{k+l}(\{1, \dots, N\})$에 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)을 쓰면 왼쪽의 값은 위의 합이다.

*오른쪽.* 오른쪽의 값은 $A \in \mathscr{P}_k(\{1, \dots, N\})$에 대한 $(-1)^{\operatorname{inv}(A, A^c)} \alpha(v_A)\,(\beta \wedge \gamma)(v_{A^c})$의 합이고, $(\beta \wedge \gamma)(v_{A^c})$는 $B \in \mathscr{P}_l(A^c)$에 대한 $(-1)^{\operatorname{inv}(B, A^c - B)} \beta(v_B)\,\gamma(v_{A^c - B})$의 합이다. $C = A^c - B$라 하면 $(A, B, C) \in T$이고
$$
\begin{aligned}
&\operatorname{inv}(A, B \cup C) + \operatorname{inv}(B, C) \\
&\quad = \operatorname{inv}(A, B) + \operatorname{inv}(A, C) \\
&\qquad + \operatorname{inv}(B, C)
\end{aligned}
$$
이다. 이번에는 $(A, B, C)$를 $A$로 보내는 함수에 같은 (6)을 쓴다.

**(2)** $M = k + l$이라 하자. $M = 0$이면 실수의 곱셈의 교환법칙이고 $(-1)^0 = 1$이다. $M \ge 1$이라 하자. $J \in \mathscr{P}_k(\{1, \dots, M\})$을 $J^c \in \mathscr{P}_l(\{1, \dots, M\})$으로 보내는 함수는 전단사이고 $(J^c)^c = J$이다. 쐐기곱의 (1)의 (i)에 의해 $\operatorname{inv}(J, J^c) + \operatorname{inv}(J^c, J) = kl$이므로 $(-1)^{\operatorname{inv}(J^c, J)} = (-1)^{kl} (-1)^{\operatorname{inv}(J, J^c)}$이다. 따라서 유한집합 위의 합의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
&(\beta \wedge \alpha)(v_1, \dots, v_M) \\
&= \sum_{J} (-1)^{\operatorname{inv}(J^c, J)} \beta(v_{J^c})\,\alpha(v_J) \\
&= (-1)^{kl} (\alpha \wedge \beta)(v_1, \dots, v_M)
\end{aligned}
$$
이다. 합은 $J \in \mathscr{P}_k(\{1, \dots, M\})$ 위의 것이다. 양변에 $(-1)^{kl}$을 곱하면 진술의 식이다.

**(3)** (2)에서 $\beta = \alpha$로 두면 $\alpha \wedge \alpha = (-1)^{k^2} \alpha \wedge \alpha$이다. $k$가 홀수이면 $k^2$도 홀수이므로 $2(\alpha \wedge \alpha) = 0$이고 $\alpha \wedge \alpha = 0$이다.

**(5)** $s$를 정해 두고 $r$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $r = s + 1$이면 정의이다. $r$에서 성립한다고 하고 $\alpha_{r+1}$이 더 있다고 하자. $P = \alpha_1 \wedge \cdots \wedge \alpha_s$, $Q = \alpha_{s+1} \wedge \cdots \wedge \alpha_r$이라 하면 정의와 (1)과 귀납 가정에 의해
$$
\begin{aligned}
&P \wedge (\alpha_{s+1} \wedge \cdots \wedge \alpha_{r+1}) \\
&= P \wedge (Q \wedge \alpha_{r+1}) \\
&= (P \wedge Q) \wedge \alpha_{r+1} \\
&= (\alpha_1 \wedge \cdots \wedge \alpha_r) \wedge \alpha_{r+1}
\end{aligned}
$$
이고, 이것은 정의에 의해 $\alpha_1 \wedge \cdots \wedge \alpha_{r+1}$이다.

**(4)** 쐐기곱의 (7)의 (i)에 의해 $dx_1 \wedge dx_2 = dx_{\{1, 2\}}$, $dx_3 \wedge dx_4 = dx_{\{3, 4\}}$이다. 같은 (i)에 의해 $dx_{\{1, 2\}}$와 $dx_{\{3, 4\}}$는 각각 자기 자신과의 쐐기곱이 $0$이고, $\operatorname{inv}(\{1, 2\}, \{3, 4\}) = 0$과 $\operatorname{inv}(\{3, 4\}, \{1, 2\}) = 4$는 모두 짝수이므로 $\omega \wedge \omega = 2\,dx_{\{1, 2, 3, 4\}}$이다. (5)에 의해 $dx_1 \wedge dx_2 \wedge dx_3 \wedge dx_4 = dx_{\{1, 2\}} \wedge dx_{\{3, 4\}} = dx_{\{1, 2, 3, 4\}}$이다. $e_1, e_2, e_3, e_4$에서의 값이 $2$이므로 $\omega \wedge \omega \ne 0$이다.
:::

## 예시와 반례

:::example[순서를 바꾸어도 같은 곱]
$\alpha$가 $1$-교대형식이고 $\gamma$가 $2$-교대형식이면 $kl = 2$가 짝수이므로 $\alpha \wedge \gamma = \gamma \wedge \alpha$입니다. 예를 들어 $\mathbb{R}^3$에서 $dx_2 \wedge dx_{\{1, 3\}}$과 $dx_{\{1, 3\}} \wedge dx_2$는 모두 $-dx_{\{1, 2, 3\}}$입니다. 역전인 쌍은 앞에서는 $(2, 1)$, 뒤에서는 $(3, 2)$로 하나씩입니다.
:::

:::example[괄호 없이 전개하기]
$\mathbb{R}^3$에서 $(dx_1 + dx_2) \wedge (dx_2 + dx_3) \wedge (dx_3 + dx_1)$을 계산해 봅시다. 앞의 둘은 $dx_1 \wedge dx_2 + dx_1 \wedge dx_3 + dx_2 \wedge dx_3$입니다. 여기에 $dx_3 + dx_1$을 곱하면 번호가 겹치는 항은 $0$이고 $dx_1 \wedge dx_2 \wedge dx_3$과 $dx_2 \wedge dx_3 \wedge dx_1$만 남습니다. (2)에 의해 $dx_1$을 두 $1$-교대형식의 곱 앞으로 옮겨도 부호가 바뀌지 않으므로 둘은 같고, 답은 $2\,dx_1 \wedge dx_2 \wedge dx_3$입니다.
:::

:::counterexample[0이 아닌 두 형식의 곱이 0인 경우]
$\mathbb{R}^3$에서 $\alpha = dx_1$과 $\beta = dx_1 \wedge dx_2$는 모두 $0$이 아니지만 (1)과 (3)에 의해 $\alpha \wedge \beta = (dx_1 \wedge dx_1) \wedge dx_2 = 0$입니다. $\alpha \wedge \beta = 0$이라고 해서 둘 가운데 하나가 $0$이라고 할 수 없습니다.
:::

## 확인 질문

:::check[양쪽에 같은 1-교대형식]
$\alpha \in \operatorname{Alt}^1(\mathbb{R}^n)$이고 $\beta \in \operatorname{Alt}^l(\mathbb{R}^n)$일 때 $\alpha \wedge \beta \wedge \alpha$는 무엇입니까?

**답.** $0$입니다. (2)에 의해 $\beta \wedge \alpha = (-1)^l \alpha \wedge \beta$이므로 $\alpha \wedge \beta \wedge \alpha = (-1)^l (\alpha \wedge \alpha) \wedge \beta$이고, (3)에 의해 $\alpha \wedge \alpha = 0$입니다.
:::

:::check[낮은 차원에서의 제곱]
$\mathbb{R}^3$의 $2$-교대형식 $\alpha$에 대하여 $\alpha \wedge \alpha$는 무엇입니까? (4)와 어긋나지 않습니까?

**답.** $0$입니다. $2 + 2 = 4 > 3$이므로 쐐기곱의 (2)에 의해 $\operatorname{Alt}^4(\mathbb{R}^3) = \{0\}$의 원소이기 때문입니다. (4)는 $\mathbb{R}^4$에서의 계산이라 어긋나지 않습니다.
:::
