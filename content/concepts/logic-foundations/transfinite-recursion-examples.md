---
title: 초한 재귀의 예
title_en: Examples of Transfinite Recursion
aliases: [초한 재귀의 예와 반례, 재귀로 다시 보는 비교 정리, examples of transfinite recursion]
kind: proposition
field: logic-foundations
msc: ["03E10"]
level: intro
proof: full
summary: "초한 재귀의 멈추는 꼴로 \"남은 원소 가운데 가장 작은 것\"을 차례로 보내 두 정렬집합의 비교 정리의 함수를 다시 얻고, 1 을 맨 뒤로 보낸 자연수의 정렬에서 짝수를 꺼내는 일이 극한 원소에서 멈추는 것을 계산하며, 극한 원소에서의 값을 정하지 않은 규칙과 정렬되지 않은 순서 위의 규칙이 함수를 하나로 정하지 못하는 예를 든다."
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, family-of-sets, finite-set, even-and-odd, strong-induction, recursion-theorem, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, strictly-order-preserving-maps-on-well-ordered-sets, comparison-of-well-ordered-sets, well-orders-of-products-and-sums, transfinite-recursion-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Order-Isomorphisms 절, Theorem thm:woalwayscomparable, content/set-theory/ordinals/iso.tex:138–162; The Transfinite Recursion Theorem(s) 절, Theorem Simple Recursion, content/set-theory/spine/recursion.tex:88–98; The Well-Ordering Problem 절, content/set-theory/choice/wellorderingproblem.tex:48–58; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–39"
    checked: original
    note: "출처는 두 정렬의 비교 정리를 분리 공리로 정한 짝의 집합 f 로 증명한다(iso.tex:143–161). 이 항목의 (1)은 같은 f 를, 출처가 선택 공리에서 정렬 정리를 얻을 때 쓰는 'g(α) = f(A ∖ g[α]) 로 정하고 남은 것이 없으면 멈춘다'는 재귀(wellorderingproblem.tex:51–58)의 꼴로 다시 얻는다. 이때 선택함수 자리에 B 의 최소 원소를 주는 함수를 둔다. 출처의 Simple Recursion 은 공집합에서의 값, 다음 서수에서의 값과 함께 극한 서수에서의 값을 주는 조항 σ(α) = θ(ran σ|α) 를 둔다(recursion.tex:88–98). (3)은 이 조항에 해당하는 규칙이 없을 때 값이 하나로 정해지지 않는 예이다. (2)와 (3)의 순서 (ℕ, ≼₁), 곧 1 을 맨 뒤로 보낸 자연수의 순서는 출처가 자연수의 0 을 맨 뒤로 옮겨 끝없이 이어지는 열 뒤에 원소 하나를 둔 순서(idea.tex:21–39)와 같은 모양이다. 출처의 자연수는 0 부터이고 이 사이트의 ℕ 은 1 부터이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. OL 오식 세 곳 원문 대조, 짝수 꺼내기 예와 |𝒲(X)|·|H(X)| 재계산."
added: 2026-12-15
---

:::statement
초한 재귀로 정의한 함수와 그 멈추는 꼴의 $R(a)$, $D$, $e$, $a_0$은 [[transfinite-recursion-theorem|초한 재귀 정리]]의 것이고, "짧다"와 비교하는 함수는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. $1$을 맨 뒤로 보낸 순서 $\preceq_1$은 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (ii)의 것이다. 다음이 성립한다.

1. (비교 정리를 재귀로) $(A, \preceq_A)$와 $(B, \preceq_B)$를 [[well-ordered-set|정렬집합]]이라 하고, 공집합이 아닌 $E \subseteq B$에 $\min E$를 대응시키는 함수 $c : \mathscr{P}(B) - \{\emptyset\} \to B$로 초한 재귀 정리의 (2)를 $W = A$, $X = B$에 쓰자. 그러면 다음이 성립한다.
   - (i) $a \in D$이면 $A_{\prec_A a} \subseteq D$이고 $e(a) = \min\bigl(B - e(A_{\prec_A a})\bigr)$이다.
   - (ii) $e : D \to B$는 $(D, \preceq_A)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수이고, $e(D)$는 $B$의 시작 마디이며, $e : D \to e(D)$는 $(D, \preceq_A)$에서 $(e(D), \preceq_B)$로의 순서동형사상이다.
   - (iii) $D = A$이거나 $e(D) = B$이다.
   - (iv) $e$는 비교 정리의 (2)의 함수 $f$와 같은 집합이고, 따라서 $D$는 그 (2)의 $D$와 같다.
2. (짝수를 꺼내기) $W = (\mathbb{N}, \preceq_1)$, $X$를 짝수인 자연수 전체의 집합 $\{2k : k \in \mathbb{N}\}$이라 하고, $c$를 공집합이 아닌 $E \subseteq X$에 정수의 순서 $\le$에 대한 최소 원소를 대응시키는 함수로 두어 초한 재귀 정리의 (2)를 쓰자. 그러면 $n \ge 2$인 모든 자연수 $n$에서 $n \in D$이고 $e(n) = 2n - 2$이다. $1 \notin D$이고 $F(1) = \emptyset$이며, $D = \mathbb{N} - \{1\} = \mathbb{N}_{\prec_1 1}$, $a_0 = 1$이고 $e : \mathbb{N} - \{1\} \to X$는 전단사이다. 또 $1$은 $(\mathbb{N}, \preceq_1)$의 극한 원소이다.
3. (극한 원소에서의 값) $(\mathbb{N}, \preceq_1)$에서 최소 원소는 $2$이고, $n \ge 2$인 자연수 $n$의 다음 원소는 $n + 1$이며, $1$은 어떤 원소의 다음 원소도 아니고 최소 원소도 아니다. 자연수 $t$마다 함수 $F_t : \mathbb{N} \to \mathbb{N}$을 $n \ge 2$이면 $F_t(n) = n - 1$, $F_t(1) = t$로 정하면, 모든 $F_t$가
   - (가) $F(2) = 1$,
   - (나) $n \ge 2$인 모든 자연수 $n$에서 $F(n + 1) = F(n) + 1$

   을 만족하고, $t \ne t'$이면 $F_t \ne F_{t'}$이다. 곧 최소 원소와 다음 원소에서만 값을 정하는 규칙 (가), (나)를 만족하는 함수 $\mathbb{N} \to \mathbb{N}$은 하나로 정해지지 않는다.
4. (정렬되지 않은 순서 위의 규칙) $P = \{x \in \mathbb{Z} : x \le 0\}$에 정수의 순서 $\le$를 주자. 함수 $F : P \to \{0, 1\}$로서 모든 $a \in P$에서

   "$F(a) = 1$인 것은 정확히 $x < a$인 모든 $x \in P$에서 $F(x) = 0$일 때"

   인 것은 없다. 한편 $(W, \preceq)$가 공집합이 아닌 정렬집합이면, $W$ 위에서 같은 조건($x < a$를 $x \prec a$로 바꾼 것)을 만족하는 함수 $F : W \to \{0, 1\}$은 정확히 하나 있고, 그것은 $F(\min W) = 1$, $a \ne \min W$이면 $F(a) = 0$인 함수이다.
:::

:::english
Transfinite recursion and its stopping form with $R(a)$, $D$, $e$, $a_0$ are as in the transfinite recursion theorem; "shorter" and the comparing function are as in the comparison theorem; $\preceq_1$ is the order on $\mathbb{N}$ moving $1$ to the end. The following hold.

1. (Comparison by recursion) Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be well-ordered sets, and apply the stopping form with $W = A$, $X = B$ and $c(E) = \min E$.
   - (i) If $a \in D$ then $A_{\prec_A a} \subseteq D$ and $e(a) = \min(B - e(A_{\prec_A a}))$.
   - (ii) $e : D \to B$ is strictly order-preserving, $e(D)$ is an initial segment of $B$, and $e : D \to e(D)$ is an order isomorphism.
   - (iii) $D = A$ or $e(D) = B$.
   - (iv) $e$ is the same set as the function $f$ of part (2) of the comparison theorem, so $D$ is its $D$.
2. (Taking out the even numbers) With $W = (\mathbb{N}, \preceq_1)$, $X$ the set of even natural numbers and $c$ the least element for $\le$: for every natural number $n \ge 2$, $n \in D$ and $e(n) = 2n - 2$; $1 \notin D$, $F(1) = \emptyset$, $D = \mathbb{N} - \{1\} = \mathbb{N}_{\prec_1 1}$, $a_0 = 1$, and $e : \mathbb{N} - \{1\} \to X$ is a bijection. Moreover $1$ is a limit element of $(\mathbb{N}, \preceq_1)$.
3. (The value at a limit element) In $(\mathbb{N}, \preceq_1)$ the least element is $2$, the successor of $n \ge 2$ is $n + 1$, and $1$ is neither the least element nor a successor. For each natural number $t$ let $F_t(n) = n - 1$ for $n \ge 2$ and $F_t(1) = t$. Every $F_t$ satisfies (a) $F(2) = 1$ and (b) $F(n + 1) = F(n) + 1$ for all $n \ge 2$, and $F_t \ne F_{t'}$ when $t \ne t'$. So the rules (a), (b), which give values only at the least element and at successors, do not determine a function $\mathbb{N} \to \mathbb{N}$.
4. (A rule on an order that is not a well-order) Let $P = \{x \in \mathbb{Z} : x \le 0\}$ with the usual order. There is no function $F : P \to \{0, 1\}$ such that for every $a \in P$, $F(a) = 1$ exactly when $F(x) = 0$ for all $x \in P$ with $x < a$. On a nonempty well-ordered set $(W, \preceq)$, the same condition (with $\prec$ for $<$) is satisfied by exactly one $F : W \to \{0, 1\}$, namely $F(\min W) = 1$ and $F(a) = 0$ for $a \ne \min W$.
:::

## 직관

(1)은 두 정렬집합을 맨 앞부터 짝지어 나가는 그림을 재귀로 그대로 적은 것입니다. $A$의 원소 $a$ 차례에, $B$에서 아직 짝이 정해지지 않은 원소들 가운데 가장 작은 것을 $a$의 짝으로 삼습니다. 남은 원소가 없으면 멈춥니다. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]는 같은 짝을 "앞부분끼리 순서동형인 짝" 전체로 한꺼번에 정했고, (1)의 (iv)는 두 방법이 같은 짝을 준다는 것입니다.

(2)에서 원소를 꺼내는 차례는 $2, 3, 4, \dots$ 다음에 맨 끝의 $1$입니다. $2, 3, 4, \dots$ 차례에 짝수 $2, 4, 6, \dots$이 하나씩 나오고, 그 끝없는 줄이 지나간 뒤의 $1$ 차례에는 남은 짝수가 없습니다. 이 예에서 멈추는 자리는 바로 앞 원소가 없는 극한 원소입니다. $(\mathbb{N}, \le)$에는 극한 원소가 없으므로 자연수 위의 재귀에는 이런 자리가 없습니다.

(3)과 (4)는 초한 재귀 정리의 두 가정, 곧 "앞의 값 전체에서 정한다"와 "정렬집합 위에서"가 왜 필요한지 보여 줍니다. (3)에서 규칙은 바로 앞 값 하나만 보고 다음 값을 정하므로, 바로 앞 원소가 없는 $1$에서는 아무 말도 하지 않습니다. (4)의 규칙은 앞의 값 전체를 보지만, 맨 앞 원소가 없는 $P$에서는 어느 값을 주어도 어딘가에서 규칙과 어긋납니다.

## 증명

:::proof
아래에서 "재귀 (n)"은 [[transfinite-recursion-theorem|초한 재귀 정리]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "마디 (n)"은 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 번호, "엄격 (n)"은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이다. 정렬 (3)의 (i)에 의해 $B$의 공집합이 아닌 부분집합마다 최소 원소가 하나씩 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 (1)의 $c$는 함수이고 $c(E) \in E$이다. (2)의 $c$도 정렬 (7)의 (i)과 정렬 (4)에 의해 같다.

**1의 증명.** (i) 재귀 (2)의 (i)에 의해 $D$는 $A$의 시작 마디이므로 $a \in D$이면 $A_{\prec_A a} \subseteq D$이다. 따라서 재귀 (2)의 (ii)에서 $R(a) = B - e(A_{\prec_A a})$이고 $e(a) = c(R(a)) = \min R(a)$이다.

(ii) $a, a' \in D$이고 $a \prec_A a'$이면 재귀 (2)의 (i)에 의해 $e(a') \in R(a') \subseteq R(a)$이므로 $e(a) = \min R(a) \preceq_B e(a')$이고, 재귀 (2)의 (iii)에 의해 $e(a) \ne e(a')$이므로 $e(a) \prec_B e(a')$이다. $y \in B$, $a \in D$, $y \preceq_B e(a)$라 하자. $y \in e(A_{\prec_A a})$이면 (i)에 의해 $y \in e(D)$이다. 아니면 $y \in R(a)$이므로 $e(a) = \min R(a) \preceq_B y$이고, $y = e(a) \in e(D)$이다. 따라서 $e(D)$는 $B$의 시작 마디이다. 마지막 문장은 동형 (3)의 (i)이다.

(iii) $D \ne A$이면 재귀 (2)의 (iv)에 의해 $D = A_{\prec_A a_0}$이고 $e : A_{\prec_A a_0} \to B$가 전사이므로 $e(D) = B$이다.

(iv) 비교 (2)의 함수와 정의역을 $f$, $D_f$라 하자. *$e \subseteq f$.* $a \in D$라 하자. 마디 (4)에 의해 $(D, \preceq_A)$는 정렬집합이고 그 (ii)에 의해 $D_{\prec_A a} = A_{\prec_A a}$이다. (ii)에 의해 $e$는 $(D, \preceq_A)$에서 $(B, \preceq_B)$로의 엄격하게 순서를 지키는 함수이고 상이 시작 마디이므로, 엄격 (5)의 (i)에 의해 $e(A_{\prec_A a}) = B_{\prec_B e(a)}$이고 $e$를 $A_{\prec_A a}$에 제한한 것은 $(A_{\prec_A a}, \preceq_A)$에서 $(B_{\prec_B e(a)}, \preceq_B)$로의 순서동형사상이다. 따라서 $(a, e(a)) \in f$이다.

*$f \subseteq e$.* $(a, b) \in f$라 하자. $a \notin D$라 하면 $D \ne A$이므로 (iii)에 의해 $b \in B = e(D)$이고, $b = e(a')$인 $a' \in D$가 있다. 앞 문단에 의해 $(a', b) \in f$이고, 비교 (2)에 의해 $f : D_f \to f(D_f)$는 순서동형사상이어서 단사이므로 $a = a' \in D$가 되어 모순이다. 따라서 $a \in D$이고 $(a, e(a)) \in f$이며, $f$가 함수이므로 $b = e(a)$, 곧 $(a, b) \in e$이다.

두 집합이 같으므로 정의역도 같아서 $D_f = D$이다.

**2의 증명.** 정렬 순서 $\preceq_1$의 정의에서 $n \ge 2$이면 $\mathbb{N}_{\prec_1 n} = \{x \in \mathbb{N} : x \ne 1, x < n\} = \{2, \dots, n - 1\}$($n = 2$이면 공집합)이고, $\mathbb{N}_{\prec_1 1} = \mathbb{N} - \{1\}$이다. "$n \in D$이고 $e(n) = 2n - 2$"를 $n \ge 2$에 대한 [[strong-induction|강한 귀납법]]으로 보이자. $n \ge 2$이고 $2 \le k < n$인 모든 $k$에서 이것이 성립한다고 하자. 그러면 $D \cap \mathbb{N}_{\prec_1 n} = \{2, \dots, n - 1\}$이고 그 상은 $\{2, 4, \dots, 2n - 4\}$($n = 2$이면 공집합)이므로, 재귀 (2)의 (ii)에 의해
$$
\begin{aligned}
R(n) &= X - \{2, 4, \dots, 2n - 4\} \\
&= \{2k : k \in \mathbb{N},\ k \ge n - 1\}
\end{aligned}
$$
이다. 이것은 $2n - 2$를 품으므로 공집합이 아니고 최소 원소는 $2n - 2$이다. 따라서 $n \in D$이고 $e(n) = 2n - 2$이다.

이제 $D \cap \mathbb{N}_{\prec_1 1} = \mathbb{N} - \{1\}$이고 그 상은 $\{2n - 2 : n \ge 2\} = X$이므로 $R(1) = \emptyset$이다. 따라서 $1 \notin D$, $F(1) = \emptyset$, $D = \mathbb{N} - \{1\}$이고, $W - D = \{1\}$이므로 $a_0 = 1$이다. 재귀 (2)의 (iv)에 의해 $e : \mathbb{N} - \{1\} \to X$는 전단사이다. 끝으로 $\mathbb{N}_{\prec_1 1} = \mathbb{N} - \{1\}$은 공집합이 아니고, 그 원소 $n$마다 $n + 1$이 그 안에서 $n$보다 $\preceq_1$로 엄격하게 크므로 최대 원소가 없다. 따라서 $1$은 극한 원소이다.

**3의 증명.** $1$이 아닌 모든 $x$에서 $2 \preceq_1 x$이고 $2 \preceq_1 1$이므로 $\min \mathbb{N} = 2$이다. $n \ge 2$이면 $\{x \in \mathbb{N} : n \prec_1 x\} = \{x : x > n\} \cup \{1\}$이고, $n + 1$은 이 집합에 속하며 그 모든 원소 $x$에서 $n + 1 \preceq_1 x$이므로 다음 원소는 $n + 1$이다. 2의 증명의 마지막 문단에 의해 $1$은 극한 원소이고, 정렬 (6)의 (ii)에 의해 최소 원소도 어떤 원소의 다음 원소도 아니다. $F_t(2) = 1$이고 $n \ge 2$이면 $F_t(n + 1) = n = F_t(n) + 1$이다. $t \ne t'$이면 $F_t(1) = t \ne t' = F_{t'}(1)$이다.

**4의 증명.** 그런 $F : P \to \{0, 1\}$이 있다고 하자. $F(b) = 1$인 $b \in P$가 있으면, $x < b$인 모든 $x \in P$에서 $F(x) = 0$이다. $b - 1 \in P$이고 $b - 1 < b$이므로 $F(b - 1) = 0$이다. 그런데 $x < b - 1$인 모든 $x \in P$는 $x < b$이므로 $F(x) = 0$이고, 조건에 의해 $F(b - 1) = 1$이 되어 모순이다. $F(b) = 1$인 $b$가 없으면 $F$의 값은 모두 $0$이고, $a = 0$에서 $x < 0$인 모든 $x \in P$가 $F(x) = 0$이므로 $F(0) = 1$이 되어 모순이다.

정렬집합 쪽: $Y = \{0, 1\}$로 두고, $h \in \operatorname{Par}_{\mathrm{seg}}(W, Y)$의 값이 모두 $0$이면 $G(h) = 1$, 그렇지 않으면 $G(h) = 0$으로 두면 재귀 정리의 (1)에 의해 $G$는 함수이다. $F : W \to \{0, 1\}$에 대하여 조건은 정확히 모든 $a$에서 $F(a) = G(F|_{W_{\prec a}})$이라는 것이므로 초한 재귀 정리에 의해 그런 $F$는 정확히 하나이다. 말한 함수 $F_*$가 조건을 만족함을 보이면 된다. $a = \min W$이면 정렬 (3)의 (ii)에 의해 $W_{\prec a} = \emptyset$이어서 조건의 오른쪽이 성립하고 $F_*(a) = 1$이다. $a \ne \min W$이면 $\min W \prec a$이고 $F_*(\min W) = 1$이므로 조건의 오른쪽이 성립하지 않고 $F_*(a) = 0$이다.
:::

## 예시와 반례

:::example[원소 셋과 원소 둘인 정렬집합의 비교]
$A = \{1, 2, 3\}$, $B = \{5, 7\}$에 정수의 순서를 주고 (1)을 따라가 봅시다. $R(1) = B$이므로 $e(1) = 5$, $R(2) = \{7\}$이므로 $e(2) = 7$, $R(3) = \emptyset$이므로 $3 \notin D$입니다. $D = \{1, 2\} = A_{< 3}$이고 $e(D) = B$이므로 (1)의 (iii)에서 둘째 경우가 성립하고, $B$는 $A$보다 짧습니다. 비교 정리의 (2)의 $f$도 $\{(1, 5), (2, 7)\}$입니다. $A_{< 1} = \emptyset$, $B_{< 5} = \emptyset$이고 $A_{< 2} = \{1\}$, $B_{< 7} = \{5\}$이기 때문입니다.
:::

## 확인 질문

:::check[(2)에서 $X$ 대신 자연수 전체 $\mathbb{N}$을 꺼내면 어디서 멈추는가?]
$c$를 $\le$에 대한 최소 원소로 두면 같은 귀납으로 $n \ge 2$에서 $e(n) = n - 1$이고, $\mathbb{N} - \{1\}$ 차례가 끝나면 꺼낸 원소 전체가 $\{n - 1 : n \ge 2\} = \mathbb{N}$이므로 $R(1) = \emptyset$입니다. 그래서 짝수일 때와 마찬가지로 $1$에서 멈추고 $D = \mathbb{N} - \{1\}$입니다.
:::
