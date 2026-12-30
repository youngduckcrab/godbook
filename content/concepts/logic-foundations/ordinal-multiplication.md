---
title: 서수의 곱
title_en: "Ordinal Multiplication"
aliases: [서수의 곱셈, ordinal multiplication, ordinal product]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "한 서수의 모양을 가진 줄을 다른 서수만큼 거듭 이어 놓은 정렬집합의 순서형을 서수의 곱으로 정하고, 곱보다 작은 서수가 몫과 나머지의 꼴로 하나씩 적힌다는 것, 재귀식, 왼쪽 분배법칙, 결합법칙, 순서와의 관계를 증명하고, 2 · ω 와 ω · 2 가 다르다는 것을 보인다."
requires: [ordinal-addition, laws-of-ordinal-addition, self-pairing-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, nested-hartogs-sets, normal-functions-on-well-ordered-sets, lexicographic-and-ordered-sum, well-orders-of-products-and-sums, order-preserving-map, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Multiplication 절, 곱의 정의, ordtimeslessiswo, ordtimesrecursion, ordinalmultiplicationisnice 와 그 뒤의 명제, content/set-theory/ord-arithmetic/multiplication.tex:21–92"
    checked: original
    note: "출처는 α × β 에 둘째 성분을 먼저 보는 순서를 주고, 이 항목은 β 쪽을 첫째 성분에 두고 사전식 순서를 준다. 두 순서는 성분을 맞바꾸는 함수로 순서동형이므로 같은 곱을 정한다. 재귀식과 다섯 성질의 증명은 출처에서 연습문제이다. 뒤의 명제(85–92)는 2 · ω = ω < ω · 2 이고 (9)에 해당한다."
  - ref: mathlib4-set-theory
    loc: "monoid, type_prod_lex, lift_mul, mul_eq_zero', leftDistribClass, mul_succ, isNormal_mul_right, isSuccLimit_mul_right, isSuccLimit_mul_left, SetTheory/Ordinal/Arithmetic.lean:369, 380, 402, 390, 413, 417, 469, 490, 500; natCast_mul, SetTheory/Ordinal/Arithmetic.lean:805; natCast_mul_omega0, SetTheory/Ordinal/Principal.lean:322"
    checked: original
    note: "출처도 b × a 의 사전식 순서의 순서형을 a · b 로 정한다. (3)은 mul_eq_zero', (9)는 natCast_mul 과 natCast_mul_omega0 에 해당한다. (5), (6), (8), (10)이 차례로 leftDistribClass, monoid 의 mul_assoc, isNormal_mul_right 와 두 isSuccLimit_mul, lift_mul 에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $X$의 서수, $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], 극한 서수와 상한은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], 유한 서수 $n_X$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 합은 [[ordinal-addition|서수의 합]]의 것이다. $B \times A$ 위의 [[lexicographic-and-ordered-sum|사전식 순서]] $\preceq_{\mathrm{lex}}$는 첫째 성분을 먼저 비교하고, 첫째 성분이 같으면 둘째 성분을 비교하는 순서이다.

**곱.** $\alpha, \beta \in H(X)$일 때 $\alpha$와 $\beta$의 **곱**(product)을
$$
\begin{aligned}
\alpha \cdot \beta = \operatorname{ot}_X\bigl(&H(X)_{\prec \beta} \times H(X)_{\prec \alpha}, \\
&\preceq_{\mathrm{lex}}\bigr)
\end{aligned}
$$
로 정하고 $\alpha\beta$로도 쓴다. 첫째 성분이 $\beta$ 쪽이다. 곧 $\alpha \cdot \beta$는 $\alpha$ 모양의 줄을 $\beta$ 번 이어 놓은 줄의 모양이다. $|H(X)_{\prec \beta} \times H(X)_{\prec \alpha}| \le |X|$이므로 이 순서형은 언제나 정해진다. 곱을 합보다 먼저 계산한다.

다음이 성립한다. 아래에서 $\alpha, \beta, \gamma \in H(X)$이다.

1. (어느 정렬로 곱해도 같다) $A$, $B$가 정렬집합이고 $|A| \le |X|$, $|B| \le |X|$이면 $\operatorname{ot}_X(B \times A, \preceq_{\mathrm{lex}}) = \operatorname{ot}_X(A) \cdot \operatorname{ot}_X(B)$이다.
2. (곱 앞의 서수들) $\eta \prec \beta$이고 $\xi \prec \alpha$인 $\eta, \xi \in H(X)$에 대하여 $\alpha\eta + \xi \prec \alpha\beta$이다. 거꾸로 $\delta \prec \alpha\beta$인 $\delta \in H(X)$마다 $\delta = \alpha\eta + \xi$, $\eta \prec \beta$, $\xi \prec \alpha$인 쌍 $(\eta, \xi)$가 정확히 하나 있다. $\eta, \eta' \prec \beta$이고 $\xi, \xi' \prec \alpha$이면, $\alpha\eta + \xi \prec \alpha\eta' + \xi'$인 것은 정확히 "$\eta \prec \eta'$이거나, $\eta = \eta'$이고 $\xi \prec \xi'$"일 때이다.
3. ($0$과 $1$) $\alpha \cdot 0 = 0 \cdot \alpha = 0$이고 $\alpha \cdot 1 = 1 \cdot \alpha = \alpha$이다. $\alpha\beta = 0$인 것은 정확히 $\alpha = 0$이거나 $\beta = 0$일 때이다.
4. (재귀식)
   - (i) $\alpha(\beta + 1) = \alpha\beta + \alpha$이다.
   - (ii) $\beta$가 극한 서수이면 $\alpha\beta = \sup\{\alpha\gamma : \gamma \in H(X),\ \gamma \prec \beta\}$이다.
5. (왼쪽 분배법칙) $\alpha(\beta + \gamma) = \alpha\beta + \alpha\gamma$이다.
6. (결합법칙) $(\alpha\beta)\gamma = \alpha(\beta\gamma)$이다.
7. (순서)
   - (i) $\alpha \ne 0$이면, $\beta \prec \gamma$인 것은 정확히 $\alpha\beta \prec \alpha\gamma$일 때이고, $\beta = \gamma$인 것은 정확히 $\alpha\beta = \alpha\gamma$일 때이다.
   - (ii) $\beta \preceq \gamma$이면 $\alpha\beta \preceq \alpha\gamma$이고 $\beta\alpha \preceq \gamma\alpha$이다.
   - (iii) $\beta \ne 0$이면 $\alpha \preceq \alpha\beta$이고 $\alpha \preceq \beta\alpha$이다.
8. (정규함수) $\alpha \ne 0$이면 $\beta$를 $\alpha\beta$로 보내는 함수 $H(X) \to H(X)$는 [[normal-functions-on-well-ordered-sets|정규함수]]이다. 따라서 $\alpha \ne 0$이고 $\beta$가 극한 서수이면 $\alpha\beta$는 극한 서수이다. $\alpha$가 극한 서수이고 $\beta \ne 0$이어도 $\alpha\beta$는 극한 서수이다.
9. (유한 서수와 $\omega$) $n$, $m$이 $0$ 이상인 정수이면 $n_X \cdot m_X = (nm)_X$이다. $n \ge 1$이면 $n_X \cdot \omega = \omega$이다. $\omega \cdot 2 = \omega + \omega$이고 $\omega \prec \omega \cdot 2$이다. 따라서 $2 \cdot \omega \ne \omega \cdot 2$이고, $(1 + 1) \cdot \omega \ne 1 \cdot \omega + 1 \cdot \omega$이다.
10. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j = j_{X,Y}$에 대하여 $j(\alpha\beta) = j(\alpha)\,j(\beta)$이다.
:::

:::english
Let $X$ be a self-pairing set. Ordinals of $X$, $\operatorname{ot}_X$, $0$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals, limit ordinals and suprema as in the entry on successors, limits and suprema, the finite ordinals $n_X$ and $\omega$ as in the entry on finite ordinals, and sums as in the entry on ordinal addition. The lexicographic order $\preceq_{\mathrm{lex}}$ on $B \times A$ compares first components first and, when these are equal, second components.

For $\alpha, \beta \in H(X)$ the **product** of $\alpha$ and $\beta$ is
$$
\begin{aligned}
\alpha \cdot \beta = \operatorname{ot}_X\bigl(&H(X)_{\prec \beta} \times H(X)_{\prec \alpha}, \\
&\preceq_{\mathrm{lex}}\bigr)
\end{aligned}
$$
also written $\alpha\beta$. The first component is on the $\beta$ side; that is, $\alpha \cdot \beta$ is the shape of a row consisting of $\beta$ many consecutive rows of shape $\alpha$. Since $|H(X)_{\prec \beta} \times H(X)_{\prec \alpha}| \le |X|$, this order type is always defined. Products are computed before sums.

The following hold. Here $\alpha, \beta, \gamma \in H(X)$.

1. (Any representatives) If $A$, $B$ are well-ordered sets with $|A| \le |X|$ and $|B| \le |X|$, then $\operatorname{ot}_X(B \times A, \preceq_{\mathrm{lex}}) = \operatorname{ot}_X(A) \cdot \operatorname{ot}_X(B)$.
2. (The ordinals below a product) If $\eta, \xi \in H(X)$, $\eta \prec \beta$ and $\xi \prec \alpha$, then $\alpha\eta + \xi \prec \alpha\beta$. Conversely, for every $\delta \in H(X)$ with $\delta \prec \alpha\beta$ there is exactly one pair $(\eta, \xi)$ with $\delta = \alpha\eta + \xi$, $\eta \prec \beta$ and $\xi \prec \alpha$. If $\eta, \eta' \prec \beta$ and $\xi, \xi' \prec \alpha$, then $\alpha\eta + \xi \prec \alpha\eta' + \xi'$ exactly when "$\eta \prec \eta'$, or $\eta = \eta'$ and $\xi \prec \xi'$".
3. ($0$ and $1$) $\alpha \cdot 0 = 0 \cdot \alpha = 0$ and $\alpha \cdot 1 = 1 \cdot \alpha = \alpha$. Moreover $\alpha\beta = 0$ exactly when $\alpha = 0$ or $\beta = 0$.
4. (Recursion equations)
   - (i) $\alpha(\beta + 1) = \alpha\beta + \alpha$.
   - (ii) If $\beta$ is a limit ordinal, then $\alpha\beta = \sup\{\alpha\gamma : \gamma \in H(X),\ \gamma \prec \beta\}$.
5. (Left distributivity) $\alpha(\beta + \gamma) = \alpha\beta + \alpha\gamma$.
6. (Associativity) $(\alpha\beta)\gamma = \alpha(\beta\gamma)$.
7. (Order)
   - (i) If $\alpha \ne 0$, then $\beta \prec \gamma$ exactly when $\alpha\beta \prec \alpha\gamma$, and $\beta = \gamma$ exactly when $\alpha\beta = \alpha\gamma$.
   - (ii) If $\beta \preceq \gamma$, then $\alpha\beta \preceq \alpha\gamma$ and $\beta\alpha \preceq \gamma\alpha$.
   - (iii) If $\beta \ne 0$, then $\alpha \preceq \alpha\beta$ and $\alpha \preceq \beta\alpha$.
8. (Normal function) If $\alpha \ne 0$, the map $H(X) \to H(X)$ sending $\beta$ to $\alpha\beta$ is a normal function. Hence $\alpha\beta$ is a limit ordinal if $\alpha \ne 0$ and $\beta$ is a limit ordinal. It is also a limit ordinal if $\alpha$ is a limit ordinal and $\beta \ne 0$.
9. (Finite ordinals and $\omega$) For integers $n, m \ge 0$, $n_X \cdot m_X = (nm)_X$. If $n \ge 1$, then $n_X \cdot \omega = \omega$. Moreover $\omega \cdot 2 = \omega + \omega$ and $\omega \prec \omega \cdot 2$. Hence $2 \cdot \omega \ne \omega \cdot 2$, and $(1 + 1) \cdot \omega \ne 1 \cdot \omega + 1 \cdot \omega$.
10. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then for the map $j = j_{X,Y}$ of the entry on enlarging the set, $j(\alpha\beta) = j(\alpha)\,j(\beta)$.
:::

## 직관

$\alpha \cdot \beta$는 "$\alpha$를 $\beta$ 번"입니다. $\beta$ 모양의 줄을 세우고, 그 줄의 사람 하나하나를 $\alpha$ 모양의 줄로 바꾸어 넣습니다. 새 줄의 사람은 몇 번째 묶음인지($\beta$ 쪽)와 묶음 안의 어디인지($\alpha$ 쪽)로 정해지고, 묶음을 먼저 비교합니다. 그래서 정의의 곱집합에서 $\beta$ 쪽이 첫째 성분입니다.

$2 \cdot \omega$는 두 사람씩 짝을 지어 끝없이 세운 줄이고, 앞에서부터 번호를 붙이면 자연수의 줄입니다. $\omega \cdot 2$는 자연수의 줄 둘을 이어 세운 것이라 둘째 줄의 첫 사람 앞에 무한히 많은 사람이 있습니다.

(2)는 새 줄의 한 사람 앞에 선 사람들을 세는 것입니다. $\eta$번 묶음의 $\xi$번 자리 앞에는 완전한 묶음이 $\eta$개, 곧 $\alpha\eta$만큼 있고 그 뒤에 자기 묶음의 앞사람이 $\xi$만큼 있습니다. 그래서 $\alpha\eta + \xi$입니다.

## 증명

:::idea
정렬집합 사이의 순서동형사상으로 (1), (2), (5), (6)을 보이고, 재귀식과 순서에 관한 성질은 (2)와 (5)에서 끌어냅니다.
:::

:::proof
"합 (n)"은 [[ordinal-addition|서수의 합]], "법칙 (n)"은 [[laws-of-ordinal-addition|서수의 합의 법칙]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "정규 (n)"은 [[normal-functions-on-well-ordered-sets|정규함수]], "이음 (n)"은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 번호이다. 곱집합에는 늘 사전식 순서를 준다. 정렬집합의 곱집합이 정렬집합이라는 것은 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)이고, $|A| \le |X|$이고 $|B| \le |X|$이면 $|B \times A| \le |X|$라는 것은 [[self-pairing-set|짝지을 수 있는 집합]]의 (3)의 (i)이다. $A$ 뒤에 $B$를 이어 붙인 정렬집합을 $A \sqcup B$로 쓴다. 정렬집합 사이의 엄격하게 순서를 지키는 전사가 순서동형사상이라는 것은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)이고, 그때 두 정렬집합의 순서형이 같다는 것은 순서형 (1)이다. 아래에서 $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$, $C = H(X)_{\prec \gamma}$라 하면 순서형 (3)에 의해 순서형은 $\alpha$, $\beta$, $\gamma$이다. (1)의 증명에서만 $A$와 $B$가 진술의 정렬집합이다.

**1의 증명.** $\operatorname{ot}_X(A) = \alpha$, $\operatorname{ot}_X(B) = \beta$라 하고 $\varphi : A \to H(X)_{\prec \alpha}$와 $\psi : B \to H(X)_{\prec \beta}$를 순서동형사상이라 하자. $(b, a)$를 $(\psi(b), \varphi(a))$로 보내는 함수는 $B \times A$에서 $H(X)_{\prec \beta} \times H(X)_{\prec \alpha}$로의 전단사이고 이음 (1)에 의해 엄격하게 순서를 지킨다.

**2의 증명.** $W = B \times A$라 하자. $(\eta, \xi) \in W$이면 이음 (1)에 의해
$$
\begin{aligned}
W_{\prec (\eta, \xi)} = {}&(H(X)_{\prec \eta} \times A) \\
&\cup (\{\eta\} \times H(X)_{\prec \xi})
\end{aligned}
$$
이다. $S = H(X)_{\prec \eta} \times A$는 이 집합의 시작 마디이고(첫째 성분이 $\eta$보다 작은 원소보다 작거나 같은 원소는 첫째 성분이 $\eta$보다 작다) 정의에 의해 순서형이 $\alpha\eta$이다. 나머지 $\{\eta\} \times H(X)_{\prec \xi}$는 $H(X)_{\prec \xi}$와 순서동형이므로(이음 (3)의 (i)) 순서형이 $\xi$이다. 합 (2)에 의해
$$\operatorname{ot}_X(W_{\prec (\eta, \xi)}) = \alpha\eta + \xi$$
이다. $\operatorname{ot}_X(W) = \alpha\beta$이므로 순서형 (4)에 의해 $(\eta, \xi)$를 $\alpha\eta + \xi$로 보내는 함수는 $W$에서 $H(X)_{\prec \alpha\beta}$로의 순서동형사상이다. (2)의 세 문장은 이 함수의 값이 $\alpha\beta$보다 작다는 것, 이 함수가 전단사라는 것, $\prec_{\mathrm{lex}}$를 양쪽으로 지킨다는 것이다.

**3의 증명.** $\alpha\beta = 0$인 것은 순서형 (6)에 의해 $B \times A = \emptyset$일 때이고, 이것은 $A = \emptyset$이거나 $B = \emptyset$, 곧 $\alpha = 0$이거나 $\beta = 0$일 때이다. 유한 (1)에 의해 $H(X)_{\prec 1}$은 원소가 하나이다. 그 원소를 $0$이라 하면 $\{0\} \times A$와 $A \times \{0\}$은 $A$와 순서동형이므로 $\alpha \cdot 1 = \alpha$이고 $1 \cdot \alpha = \alpha$이다.

**5의 증명.** 합 (1)과 (1)에 의해 $\alpha(\beta + \gamma)$는 $(B \sqcup C) \times A$의 순서형이고, 합 (1)에 의해 $\alpha\beta + \alpha\gamma$는 $(B \times A) \sqcup (C \times A)$의 순서형이다. $((x, i), a)$를 $((x, a), i)$로 보내는 함수는 앞의 것에서 뒤의 것으로의 전단사이다. $((x, i), a) \prec ((y, k), a')$이라 하자. $i = 0$이고 $k = 1$이면 뒤의 것에서도 앞에 선다. $i = k$이면 $x \prec y$이거나, $x = y$이고 $a \prec a'$이므로 $(x, a) \prec_{\mathrm{lex}} (y, a')$이다. $i = 1$이고 $k = 0$인 경우는 없다. 따라서 이 함수는 엄격하게 순서를 지킨다.

**4의 증명.** (i) (5)와 (3)에 의해 $\alpha(\beta + 1) = \alpha\beta + \alpha \cdot 1 = \alpha\beta + \alpha$이다.

(ii) $\alpha = 0$이면 (3)에 의해 양쪽이 $0$이다. $\alpha \ne 0$이고 $\beta$가 극한 서수라 하자. $\gamma \prec \beta$이면 (2)에서 $\eta = \gamma$, $\xi = 0$으로 두어 $\alpha\gamma \prec \alpha\beta$이다. 따라서 $\alpha\beta$는 상계이다. $\delta \prec \alpha\beta$이면 (2)에 의해 $\delta = \alpha\eta + \xi$, $\eta \prec \beta$, $\xi \prec \alpha$로 쓸 수 있고, 법칙 (2)와 (i)에 의해
$$\delta \prec \alpha\eta + \alpha = \alpha(\eta + 1)$$
이다. 상한 (2)에 의해 $\eta + 1 \prec \beta$이므로 $\delta$는 상계가 아니다. 따라서 $\alpha\beta$가 상한이다.

**6의 증명.** (1)에 의해 $(\alpha\beta)\gamma$는 $C \times (B \times A)$의 순서형이고 $\alpha(\beta\gamma)$는 $(C \times B) \times A$의 순서형이다. $(c, (b, a))$를 $((c, b), a)$로 보내는 함수는 전단사이고, 양쪽 모두 $c$, $b$, $a$의 차례로 처음 다른 성분을 비교하므로 엄격하게 순서를 지킨다.

**7의 증명.** (i) $\alpha \ne 0$이고 $\beta \prec \gamma$이면 (2)에서 $\beta$ 자리에 $\gamma$를 두고 $\eta = \beta$, $\xi = 0$으로 두어 $\alpha\beta \prec \alpha\gamma$이다. $\beta = \gamma$와 $\gamma \prec \beta$에서도 각각 $=$와 거꾸로 된 $\prec$를 얻으므로, 세 경우 가운데 정확히 하나가 성립한다는 것에서 역도 성립한다.

(ii) 첫째는 $\alpha \ne 0$이면 (i)이고 $\alpha = 0$이면 양쪽이 $0$이다. 둘째는 $B \subseteq C$에서 $A \times B \subseteq A \times C$이고 앞의 순서가 뒤의 순서를 제한한 것이므로 순서형 (5)이다.

(iii) $\beta \ne 0$이면 $1 \preceq \beta$이므로 (ii)와 (3)에 의해 $\alpha = \alpha \cdot 1 \preceq \alpha\beta$이고 $\alpha = 1 \cdot \alpha \preceq \beta\alpha$이다.

**8의 증명.** $\alpha \ne 0$이면 (7)의 (i)에 의해 $\alpha\beta \prec \alpha(\beta + 1)$이고, 극한 서수에서는 (4)의 (ii)가 있으므로 정규 (1)에 의해 정규함수이다. $\beta$가 극한 서수이면 정규 (3)에 의해 $\alpha\beta$는 극한 서수이다. $\alpha$가 극한 서수이고 $\beta \ne 0$이라 하자. $\alpha \ne 0$이므로 $\beta$가 극한 서수인 경우는 이미 보였다. 그렇지 않으면 상한 (2)에 의해 $\beta = \beta' + 1$이고 $\alpha\beta = \alpha\beta' + \alpha$이며, 이것은 법칙 (5)에 의해 극한 서수이다.

**9의 증명.** $n$을 하나 잡고 $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n_X \cdot 0 = 0$이다. $n_X \cdot m_X = (nm)_X$이면 유한 (2), (4)의 (i), 법칙 (6)에 의해 $n_X \cdot (m + 1)_X = (nm)_X + n_X = (n(m + 1))_X$이다.

$n \ge 1$이라 하자. $\omega$는 극한 서수이고 $\gamma \prec \omega$인 $\gamma$는 유한 서수이므로 (4)의 (ii)에 의해 $n_X \cdot \omega = \sup\{(nm)_X : m \ge 0\} \preceq \omega$이다. (7)의 (iii)에 의해 $\omega \preceq n_X \cdot \omega$이므로 둘은 같다.

법칙 (6)에 의해 $2 = 1 + 1$이므로 (5)와 (3)에 의해 $\omega \cdot 2 = \omega + \omega$이고, 법칙 (2)에 의해 $\omega = \omega + 0 \prec \omega + \omega$이다. $1 \cdot \omega + 1 \cdot \omega = \omega + \omega$이고 $(1 + 1) \cdot \omega = 2 \cdot \omega = \omega$이므로 마지막 문장이 성립한다.

**10의 증명.** [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (1)에 의해 $j(\alpha\beta) = \operatorname{ot}_Y(B \times A)$이고, (1)을 $Y$에 쓰면 이것은 $\operatorname{ot}_Y(A) \cdot \operatorname{ot}_Y(B) = j(\alpha)\,j(\beta)$이다.
:::

## 예시와 반례

:::example[$(\omega + 1) \cdot 2$의 계산]
$2 = 1 + 1$이므로 (5)에 의해
$$
\begin{aligned}
(\omega + 1) \cdot 2 &= (\omega + 1) + (\omega + 1) \\
&= \omega + (1 + \omega) + 1 \\
&= \omega + \omega + 1 \\
&= \omega \cdot 2 + 1
\end{aligned}
$$
입니다. $\omega \cdot 2 + 1 \cdot 2 = \omega \cdot 2 + 2$와 다릅니다.
:::

:::example[$\omega \cdot \omega$ 앞의 서수들]
(2)에서 $\alpha = \beta = \omega$로 두면 $\omega \cdot \omega$보다 작은 서수는 $\omega \cdot m + n$ 꼴로 정확히 하나씩 적힙니다. 여기서 $m$과 $n$은 유한 서수입니다. $\omega \cdot 2 + 5 \prec \omega \cdot 3 + 1$처럼 $m$을 먼저 비교합니다.
:::

:::counterexample[오른쪽에서 분배할 수 없다]
(9)에 의해 $(1 + 1) \cdot \omega = \omega$이지만 $1 \cdot \omega + 1 \cdot \omega = \omega \cdot 2$입니다. (5)는 합이 오른쪽 자리에 있을 때의 법칙입니다.
:::

:::counterexample[왼쪽 자리의 순서는 엄격하지 않다]
(7)의 (ii)의 둘째 부등식에서 $\preceq$를 $\prec$로 바꿀 수 없습니다. $1 \prec 2$이지만 $1 \cdot \omega = \omega = 2 \cdot \omega$입니다. 그래서 $\beta\alpha = \gamma\alpha$이고 $\alpha \ne 0$이어도 $\beta = \gamma$라고 할 수 없습니다.
:::

## 확인 질문

:::check[$\omega \cdot 3$과 $3 \cdot \omega$ 가운데 자연수의 줄과 모양이 같은 것은 어느 것인가?]
$3 \cdot \omega$입니다. (9)에 의해 $3 \cdot \omega = \omega$이고, $\omega \cdot 3$은 자연수의 줄 셋을 이어 세운 것이라 $\omega$보다 큽니다.
:::

:::check[$\alpha \ne 0$이고 $\beta$가 다음 서수이면 $\alpha\beta$도 다음 서수인가?]
아닙니다. $\omega \cdot 1 = \omega$는 극한 서수입니다. $\alpha$와 $\beta$가 둘 다 다음 서수이면 그렇습니다. $\alpha = \alpha' + 1$, $\beta = \beta' + 1$이면 $\alpha\beta = \alpha\beta' + \alpha' + 1$이기 때문입니다.
:::
