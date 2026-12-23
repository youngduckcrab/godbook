---
title: 수체의 노름과 대각합
title_en: Norm and Trace in a Number Field
aliases: [norm in a number field, trace in a number field, "Nm_K", "Tr_K", 수체의 원소의 노름, 수체의 원소의 대각합, field polynomial]
kind: definition
field: number-theory
msc: ["11R04", "12F05"]
level: undergrad
summary: "수체 K 의 원소 α 를 곱하는 선형사상의 행렬식과 대각합을 유리수로 되돌린 것을 α 의 노름과 대각합이라 한다. 노름은 매장의 값의 곱, 대각합은 매장의 값의 합과 같다. 노름은 곱셈적이고 0 에서만 0 이며, 대수적 정수의 노름과 대각합은 정수이다. 이차 수체에서는 앞 강의의 노름과 대각합과 같다."
requires: [number-field, embeddings-of-a-number-field, splitting-fields-in-complex-numbers, multiplication-on-a-simple-extension, determinant-over-a-field, trace-of-linear-map-over-a-field, product-over-a-finite-set-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, algebraic-integer, degree-of-a-polynomial, quadratic-field, norm-and-trace-in-quadratic-field, subfield, polynomial-ring, algebraic-integers-form-a-ring, rational-algebraic-integers, gauss-lemma, irreducible-polynomial]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.4절 Norms and Traces, Definition 2.4.2 와 그 뒤 문단 p.33; Proposition 2.4.3 과 그 뒤 문단 p.34; Corollary 2.4.4 와 그 뒤 문단 p.34; 20장 Exercises, 19 (e) p.203"
    checked: original
    note: "Definition 2.4.2 는 노름과 대각합을 a 를 왼쪽에서 곱하는 사상의 행렬식과 대각합으로 정의한다. 이 항목의 정의와 같은 방식이고, 출처는 수체 K ⊂ L 사이의 노름을 정의하는데 이 항목은 K 에서 유리수로 가는 것만 둔다. Proposition 2.4.3 은 매장의 값의 곱과 합이라는 것으로 (1)과 같다. 그 증명은 특성다항식이 최소다항식의 [L : K(a)] 제곱이라는 것을 쓴다. (5)의 (i)과 같은 내용이다. 그 뒤 문단은 곱과 합을 서로 다른 값이 아니라 모든 매장에 걸쳐 해야 한다고 적고 a = 1 을 예로 든다. Corollary 2.4.4 는 수체의 탑에서의 노름과 대각합이고, 이 항목의 (4)의 (i)은 그 가운데 원소가 작은 체에 있는 경우이다. 그 뒤 문단은 대수적 정수의 노름과 대각합이 대수적 정수라고 적는다. 연습문제 19 (e)는 삼차 수체의 원소를 곱하는 행렬의 예를 하나 들라고 한다. '행렬로 셈한 노름과 대각합'과 같은 발상이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, Norms and traces 절, 노름이 체에 따라 달라야 한다는 문단 alg-NT/norm-trace.tex:45–59, definition :60–66, example [Norm of a+b√2] :74–82, example [Norm of a+b∛2+c∛4] :83–94, Proposition [Norms and traces are rational integers] :96–99, remark :108–118, Theorem [Morally correct definition of norm and trace] :120–129, example [Explicit computation of matrices for a+b√2] :141–169, 곱셈성과 덧셈성 :237–242"
    checked: original
    note: "출처는 차수가 n 인 α 의 노름을 켤레의 곱의 k 제곱(k 는 K 의 차수를 n 으로 나눈 값)으로, 대각합을 켤레의 합의 k 배로 정의한 뒤, 곱셈 사상의 행렬식과 대각합과 같다는 것을 정리로 보인다. 이 항목은 거꾸로 곱셈 사상으로 정의한다. remark 는 매장의 곱과 합으로 써도 된다고 적는다. 96–99행의 명제는 대수적 정수의 노름과 대각합이 정수라는 것이고, 증명은 비에타의 공식을 힌트로 남긴다. (6)의 (i)과 같은 내용이다. 45–59행은 5 의 노름이 ℚ 에서는 5, ℚ(i) 에서는 25 여야 한다고 적는다. '체를 키우면 노름이 바뀐다'와 같은 발상이다. 141–169행은 이차 수체에서 곱셈 사상의 행렬을 적어 노름과 대각합을 셈한다. '행렬로 셈한 노름과 대각합'과 같은 방법이다. 237–242행은 곱셈 사상의 합성에서 노름의 곱셈성을 얻는 것으로 (2)에 해당한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "5장 Trace, Norm, and Discriminant, trace 와 norm 의 정의와 그 뒤의 성질, Proposition 15 pp.22–23, p.24 의 N.B. 둘; 6장 Algebraic Integers and Number Rings, Proposition 26 의 (i)과 증명 pp.34–36"
    checked: original
    note: "출처는 노름과 대각합을 매장의 값의 곱과 합으로 정의하고, 그 값이 밑체에 속한다는 것을 Proposition 15 에서 증명한다. 정의에서 곧바로 나오는 성질로 덧셈적, 곱셈적 성질과 밑체의 원소에서의 값을 적는다. (2)의 (i), (ii)에 해당한다. p.24 의 첫 N.B. 는 최소다항식의 상수항과 끝에서 둘째 계수로 노름과 대각합을 적는 식이고, 둘째 N.B. 는 곱셈의 행렬로 계산하는 식이다. Proposition 26 의 (i)은 (6)의 (i)이다. 그 증명은 매장의 값을 근으로 갖는 다항식이 유리수 계수이고 최소다항식의 거듭제곱이라는 것을 대칭다항식으로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원소의 차수와 최소다항식은 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$와 매장의 값은 [[embeddings-of-a-number-field|수체의 매장]]의 것이다. $\iota(\mathbb{Q})$와 환 동형사상 $\iota_{\mathbb{Q}} : \mathbb{Q} \to \iota(\mathbb{Q})$, $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 곱셈 사상 $\operatorname{mul}_{\alpha}$는 [[multiplication-on-a-simple-extension|단순 확대의 곱셈 사상과 근]]의 것이고, 선형사상의 행렬식은 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 매장 전체에 걸친 곱 $\prod_{\sigma \in \operatorname{Emb}(K)}$은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]], 합 $\sum_{\sigma \in \operatorname{Emb}(K)}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이고, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이다.

**정의.** $K$가 차수가 $n$인 수체이고 $\alpha \in K$라 하자. $K$를 $\iota(\mathbb{Q})$의 유한 확대로 본 $\alpha$의 곱셈 사상 $\operatorname{mul}_{\alpha} : K \to K$의 행렬식과 대각합은 $\iota(\mathbb{Q})$의 원소이다. 유리수
$$
\begin{aligned}
\operatorname{Nm}_K(\alpha) &= \iota_{\mathbb{Q}}^{-1}(\det \operatorname{mul}_{\alpha}), \\
\operatorname{Tr}_K(\alpha) &= \iota_{\mathbb{Q}}^{-1}(\operatorname{tr} \operatorname{mul}_{\alpha})
\end{aligned}
$$
를 각각 $K$에서의 $\alpha$의 **노름**(norm)과 **대각합**(trace)이라 한다. 곧 $\iota(\operatorname{Nm}_K(\alpha)) = \det \operatorname{mul}_{\alpha}$이고 $\iota(\operatorname{Tr}_K(\alpha)) = \operatorname{tr} \operatorname{mul}_{\alpha}$이다. $K$의 기저를 어떻게 잡아도 그 기저에 관한 $\operatorname{mul}_{\alpha}$의 행렬의 행렬식과 대각합이 이 값이다. 두 기호는 늘 아래첨자 $K$와 함께 쓴다.

다음이 성립한다. 아래에서 $\alpha, \beta \in K$이고 $q \in \mathbb{Q}$이다.

1. (매장의 곱과 합)
   $$
   \begin{aligned}
   \iota(\operatorname{Nm}_K(\alpha)) &= \prod_{\sigma \in \operatorname{Emb}(K)} \sigma(\alpha), \\
   \iota(\operatorname{Tr}_K(\alpha)) &= \sum_{\sigma \in \operatorname{Emb}(K)} \sigma(\alpha)
   \end{aligned}
   $$
   이다.
2. (곱셈적, 덧셈적)
   - (i) $\operatorname{Nm}_K(\alpha\beta) = \operatorname{Nm}_K(\alpha)\operatorname{Nm}_K(\beta)$이고 $\operatorname{Nm}_K(\iota(q)) = q^n$이다. 따라서 $\operatorname{Nm}_K(1) = 1$, $\operatorname{Nm}_K(\iota(q)\alpha) = q^n \operatorname{Nm}_K(\alpha)$, $\operatorname{Nm}_K(-\alpha) = (-1)^n \operatorname{Nm}_K(\alpha)$이고, $0$ 이상인 모든 정수 $k$에서 $\operatorname{Nm}_K(\alpha^k) = \operatorname{Nm}_K(\alpha)^k$이다.
   - (ii) $\operatorname{Tr}_K(\alpha + \beta) = \operatorname{Tr}_K(\alpha) + \operatorname{Tr}_K(\beta)$, $\operatorname{Tr}_K(\iota(q)\alpha) = q \operatorname{Tr}_K(\alpha)$이고 $\operatorname{Tr}_K(\iota(q)) = nq$이다. 특히 $\operatorname{Tr}_K(1) = n$이다.
3. (노름이 $0$인 원소) $\operatorname{Nm}_K(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다. $\alpha \ne 0$이면 $\operatorname{Nm}_K(\alpha^{-1}) = \operatorname{Nm}_K(\alpha)^{-1}$이다.
4. (부분체와 매장의 상)
   - (i) $M$이 $\mathbb{C}$의 부분체이고 $M \subseteq K$이며 $\alpha \in M$이라 하자. $k = [K : M]$으로 두면
     $$
     \begin{aligned}
     \operatorname{Nm}_K(\alpha) &= \operatorname{Nm}_M(\alpha)^k, \\
     \operatorname{Tr}_K(\alpha) &= k \operatorname{Tr}_M(\alpha)
     \end{aligned}
     $$
     이다.
   - (ii) $\sigma \in \operatorname{Emb}(K)$이면 $\operatorname{Nm}_{\sigma(K)}(\sigma(\alpha)) = \operatorname{Nm}_K(\alpha)$이고 $\operatorname{Tr}_{\sigma(K)}(\sigma(\alpha)) = \operatorname{Tr}_K(\alpha)$이다. 특히 $\sigma(K) = K$이면 $\sigma(\alpha)$와 $\alpha$의 노름이 같고 대각합이 같다.
5. (매장의 값을 근으로 갖는 다항식) $\alpha$의 차수가 $m$, 최소다항식이 $h$이고 $k$가 $n = km$인 자연수라 하자.
   $$
   P_{\alpha} = \prod_{\sigma \in \operatorname{Emb}(K)} \bigl(X - \sigma(\alpha)\bigr)
   $$
   를 두면($\mathbb{C}[X]$에서의 곱) 다음이 성립한다. ($P_{\alpha}$는 이 항목에서 쓰는 이름이다.)
   - (i) $P_{\alpha} = h^k$이다. 따라서 $P_{\alpha}$는 $\iota(\mathbb{Q})[X]$의 원소이고 차수가 $n$인 모닉 다항식이다. $\alpha$가 $K$의 원시원이면 $P_{\alpha} = h$이다.
   - (ii) $\operatorname{coef}_0(P_{\alpha}) = (-1)^n \iota(\operatorname{Nm}_K(\alpha))$이고 $\operatorname{coef}_{n-1}(P_{\alpha}) = -\iota(\operatorname{Tr}_K(\alpha))$이다.
6. (대수적 정수) $\alpha$가 대수적 정수라 하자.
   - (i) 모든 $\sigma \in \operatorname{Emb}(K)$에서 $\sigma(\alpha)$는 대수적 정수이다. $\operatorname{Nm}_K(\alpha)$와 $\operatorname{Tr}_K(\alpha)$는 정수이다.
   - (ii) (5)의 $h$와 $P_{\alpha}$의 계수는 모두 $\iota(\mathbb{Z})$에 속한다. 곧 $h = g^{\iota}$, $P_{\alpha} = u^{\iota}$인 모닉 다항식 $g, u \in \mathbb{Z}[X]$가 있다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, 모든 $\alpha \in K$에서 $\operatorname{Nm}_K(\alpha) = \operatorname{Nm}_d(\alpha)$이고 $\operatorname{Tr}_K(\alpha) = \operatorname{Tr}_d(\alpha)$이다. 오른쪽은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 것이다.
:::

:::english
Number fields and embeddings are as in the entries on number fields and on embeddings of a number field; $\operatorname{mul}_{\alpha}$ is the multiplication map of the entry on multiplication maps on a simple extension.

**Definition.** Let $K$ be a number field of degree $n$ and $\alpha \in K$. Regard $K$ as a finite extension of $\iota(\mathbb{Q})$. The rational numbers
$$
\begin{aligned}
\operatorname{Nm}_K(\alpha) &= \iota_{\mathbb{Q}}^{-1}(\det \operatorname{mul}_{\alpha}), \\
\operatorname{Tr}_K(\alpha) &= \iota_{\mathbb{Q}}^{-1}(\operatorname{tr} \operatorname{mul}_{\alpha})
\end{aligned}
$$
are called the **norm** and the **trace** of $\alpha$ in $K$. They are the determinant and the trace of the matrix of $\operatorname{mul}_{\alpha}$ with respect to any basis of $K$.

Let $\alpha, \beta \in K$ and $q \in \mathbb{Q}$.

1. (Product and sum over the embeddings)
   $$
   \begin{aligned}
   \iota(\operatorname{Nm}_K(\alpha)) &= \prod_{\sigma \in \operatorname{Emb}(K)} \sigma(\alpha), \\
   \iota(\operatorname{Tr}_K(\alpha)) &= \sum_{\sigma \in \operatorname{Emb}(K)} \sigma(\alpha).
   \end{aligned}
   $$
2. (Multiplicative, additive)
   - (i) $\operatorname{Nm}_K(\alpha\beta) = \operatorname{Nm}_K(\alpha)\operatorname{Nm}_K(\beta)$ and $\operatorname{Nm}_K(\iota(q)) = q^n$. Hence $\operatorname{Nm}_K(1) = 1$, $\operatorname{Nm}_K(\iota(q)\alpha) = q^n \operatorname{Nm}_K(\alpha)$, $\operatorname{Nm}_K(-\alpha) = (-1)^n \operatorname{Nm}_K(\alpha)$, and $\operatorname{Nm}_K(\alpha^k) = \operatorname{Nm}_K(\alpha)^k$ for every integer $k \ge 0$.
   - (ii) $\operatorname{Tr}_K(\alpha + \beta) = \operatorname{Tr}_K(\alpha) + \operatorname{Tr}_K(\beta)$, $\operatorname{Tr}_K(\iota(q)\alpha) = q \operatorname{Tr}_K(\alpha)$, and $\operatorname{Tr}_K(\iota(q)) = nq$. In particular $\operatorname{Tr}_K(1) = n$.
3. (Elements of norm $0$) $\operatorname{Nm}_K(\alpha) = 0$ exactly when $\alpha = 0$. If $\alpha \ne 0$, then $\operatorname{Nm}_K(\alpha^{-1}) = \operatorname{Nm}_K(\alpha)^{-1}$.
4. (Subfields and images of embeddings)
   - (i) Let $M$ be a subfield of $\mathbb{C}$ with $M \subseteq K$ and $\alpha \in M$, and put $k = [K : M]$. Then
     $$
     \begin{aligned}
     \operatorname{Nm}_K(\alpha) &= \operatorname{Nm}_M(\alpha)^k, \\
     \operatorname{Tr}_K(\alpha) &= k \operatorname{Tr}_M(\alpha).
     \end{aligned}
     $$
   - (ii) If $\sigma \in \operatorname{Emb}(K)$, then $\operatorname{Nm}_{\sigma(K)}(\sigma(\alpha)) = \operatorname{Nm}_K(\alpha)$ and $\operatorname{Tr}_{\sigma(K)}(\sigma(\alpha)) = \operatorname{Tr}_K(\alpha)$. In particular, if $\sigma(K) = K$, then $\sigma(\alpha)$ and $\alpha$ have the same norm and the same trace.
5. (The polynomial with the values of the embeddings as roots) Let $\alpha$ have degree $m$ and minimal polynomial $h$, and let $k$ be the natural number with $n = km$. In $\mathbb{C}[X]$ put
   $$
   P_{\alpha} = \prod_{\sigma \in \operatorname{Emb}(K)} \bigl(X - \sigma(\alpha)\bigr) .
   $$
   - (i) $P_{\alpha} = h^k$. Hence $P_{\alpha}$ belongs to $\iota(\mathbb{Q})[X]$ and is monic of degree $n$. If $\alpha$ is a primitive element of $K$, then $P_{\alpha} = h$.
   - (ii) $\operatorname{coef}_0(P_{\alpha}) = (-1)^n \iota(\operatorname{Nm}_K(\alpha))$ and $\operatorname{coef}_{n-1}(P_{\alpha}) = -\iota(\operatorname{Tr}_K(\alpha))$.
6. (Algebraic integers) Let $\alpha$ be an algebraic integer.
   - (i) $\sigma(\alpha)$ is an algebraic integer for every $\sigma \in \operatorname{Emb}(K)$. The numbers $\operatorname{Nm}_K(\alpha)$ and $\operatorname{Tr}_K(\alpha)$ are integers.
   - (ii) All coefficients of $h$ and $P_{\alpha}$ in (5) lie in $\iota(\mathbb{Z})$; that is, there are monic polynomials $g, u \in \mathbb{Z}[X]$ with $h = g^{\iota}$ and $P_{\alpha} = u^{\iota}$.
7. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then $\operatorname{Nm}_K(\alpha) = \operatorname{Nm}_d(\alpha)$ and $\operatorname{Tr}_K(\alpha) = \operatorname{Tr}_d(\alpha)$ for every $\alpha \in K$, where the right-hand sides are the norm and trace of the entry on quadratic fields.
:::

## 직관

이차 수체에서 $\alpha$의 노름은 $\alpha$와 그 켤레의 곱이었습니다. 차수가 $n$인 수체에서 켤레의 구실을 하는 것은 매장 $n$개의 값입니다. 그 값을 모두 곱하면 복소수들의 곱인데도 언제나 유리수가 나옵니다. 정의가 그 까닭을 말해 줍니다. 노름은 처음부터 유리수로 이루어진 행렬의 행렬식이기 때문입니다.

두 가지 모습은 쓰임이 다릅니다. 행렬식으로 보면 유리수라는 것과 곱셈적이라는 것이 바로 보이고, 기저를 정해 손으로 계산하기도 좋습니다. 매장의 곱으로 보면 크기를 어림하거나, 대수적 정수라는 성질을 넘겨주기에 좋습니다.

노름과 대각합은 원소만이 아니라 체에도 달려 있습니다. 유리수 $q$의 노름은 차수가 $n$인 수체에서 $q^n$입니다. (4)는 체를 키울 때 노름과 대각합이 어떻게 바뀌는지를 정확히 적은 것입니다. 매장의 값이 겹쳐도 겹친 횟수만큼 모두 곱하고 더한다는 것을 잊지 않으면 됩니다.

## 증명

:::idea
(1)은 단순 확대의 곱셈 사상과 근의 (3)을 $F = \iota(\mathbb{Q})$, $E = \mathbb{C}$와 포함 함수에 쓴 것이다. (2)와 (3)은 곱셈 사상의 성질을 옮긴 것이고, (4)와 (5)는 (1)의 곱을 값이 같은 매장끼리 묶어 계산한다. (6)은 대수적 정수이면서 유리수를 옮긴 수는 정수를 옮긴 수뿐이라는 것을 쓴다.
:::

:::hint
(5)의 (ii)의 둘째 식은 일차식의 개수에 대한 귀납으로 보인다. (6)의 (ii)는 대수적 정수를 계수로 갖는 다항식 전체가 환을 이룬다는 것을 쓴다.
:::

:::proof
**(1)** 수체의 (4)로 $K$의 원시원 $\gamma$를 잡고 $f$를 그 최소다항식이라 하자. 수체의 매장의 (2)에 의해 $f$의 $\mathbb{C}$ 안의 근은 정확히 $n$개이다. 그 근을 $r_1, \dots, r_n$으로 늘어놓고 단순 확대의 곱셈 사상과 근의 설정을 $F = \iota(\mathbb{Q})$, $L = K$, $E = \mathbb{C}$, 포함 함수 $\varphi$에 쓰면, $\sigma_i$는 $\gamma$를 $r_i$로 보내는 매장이다. 수체의 매장의 (2)에 의해 $i$에 $\sigma_i$를 대응시키는 함수 $\{1, \dots, n\} \to \operatorname{Emb}(K)$는 전단사이다. 따라서 그 (3)에서
$$
\begin{aligned}
\iota(\operatorname{Nm}_K(\alpha)) &= \sigma_1(\alpha) \cdots \sigma_n(\alpha) \\
&= \prod_{\sigma \in \operatorname{Emb}(K)} \sigma(\alpha)
\end{aligned}
$$
이고(가환환 값의 유한집합 위의 곱의 (2)의 (i), (3)), 대각합도 아벨군 값의 유한집합 위의 합의 (2)의 (i), (3)에 의해 같다.

**(2)** $\iota_{\mathbb{Q}}$가 환 동형사상이므로 단순 확대의 곱셈 사상과 근의 (1)의 (ii), (iii)을 $\iota_{\mathbb{Q}}^{-1}$로 옮기면 $\operatorname{Nm}_K(\alpha\beta)$, $\operatorname{Nm}_K(\iota(q))$, $\operatorname{Tr}_K(\alpha + \beta)$, $\operatorname{Tr}_K(\iota(q)\alpha)$, $\operatorname{Tr}_K(\iota(q))$의 등식이 나온다. $-\alpha = \iota(-1)\alpha$이고, 거듭제곱의 등식은 $k$에 대한 귀납으로 나온다.

**(3)** 같은 항목의 (1)의 (ii)에 의해 $\operatorname{Nm}_K(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다. $\alpha \ne 0$이면 (2)에 의해 $\operatorname{Nm}_K(\alpha)\operatorname{Nm}_K(\alpha^{-1}) = \operatorname{Nm}_K(1) = 1$이다.

**(4)** (i) 각 $\sigma \in \operatorname{Emb}(K)$에 $\sigma|_M$을 대응시키는 함수 $\operatorname{Emb}(K) \to \operatorname{Emb}(M)$으로 (1)의 곱을 나누자(가환환 값의 유한집합 위의 곱의 (7)). 수체의 매장의 (4)에 의해 $\tau \in \operatorname{Emb}(M)$마다 $\sigma|_M = \tau$인 $\sigma$는 $k$개이고, 그런 $\sigma$에서 $\sigma(\alpha) = \tau(\alpha)$이다. 따라서 같은 항목의 (4)에 의해
$$
\begin{aligned}
\iota(\operatorname{Nm}_K(\alpha)) &= \prod_{\tau \in \operatorname{Emb}(M)} \tau(\alpha)^k \\
&= \Bigl(\prod_{\tau \in \operatorname{Emb}(M)} \tau(\alpha)\Bigr)^k \\
&= \iota(\operatorname{Nm}_M(\alpha))^k
\end{aligned}
$$
이다. 대각합은 아벨군 값의 유한집합 위의 합의 (8)과 (4)의 (ii), (iii)에 의해 같은 방식으로 나온다. $\iota$가 단사이므로 주장이 성립한다.

(ii) 수체의 매장의 (6)의 (ii)에 의해 $\rho$에 $\rho \circ \sigma$를 대응시키는 함수 $\operatorname{Emb}(\sigma(K)) \to \operatorname{Emb}(K)$는 전단사이다. 따라서 $\prod_{\rho} \rho(\sigma(\alpha)) = \prod_{\sigma' \in \operatorname{Emb}(K)} \sigma'(\alpha)$이고(가환환 값의 유한집합 위의 곱의 (3)) 합도 같다. (1)을 양쪽에 쓴다.

**(5)** (i) $h$의 $\mathbb{C}$ 안의 근 전체의 집합을 $R$이라 하자. 수체의 매장의 (5)의 (i)에 의해 $|R| = m$이고, $\beta \in R$마다 $\sigma(\alpha) = \beta$인 $\sigma$는 $k$개이다. 곱을 $\sigma(\alpha)$의 값에 따라 나누면
$$
\begin{aligned}
P_{\alpha} &= \prod_{\beta \in R} (X - \beta)^k \\
&= \Bigl(\prod_{\beta \in R} (X - \beta)\Bigr)^k
\end{aligned}
$$
이다. ℂ 안의 분해체의 (3)의 (i)에 의해 $h = (X - c_1) \cdots (X - c_m)$이고 $R = \{c_1, \dots, c_m\}$인 복소수의 열이 있다. $|R| = m$이므로 $c_1, \dots, c_m$은 서로 다르고, 따라서 $h = \prod_{\beta \in R}(X - \beta)$이다. 곧 $P_{\alpha} = h^k$이다. $h \in \iota(\mathbb{Q})[X]$이므로 [[subfield|부분체]]의 (3)의 (iv)에 의해 $h^k \in \iota(\mathbb{Q})[X]$이다. 가환환 값의 유한집합 위의 곱의 (10)의 (i)에 의해 $P_{\alpha}$는 차수가 $n$인 모닉 다항식이다. $\alpha$가 원시원이면 $m = n$이고 $k = 1$이다.

(ii) 가환환 값의 유한집합 위의 곱의 (10)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{coef}_0(P_{\alpha}) &= P_{\alpha}(0) \\
&= \prod_{\sigma \in \operatorname{Emb}(K)} \bigl(-\sigma(\alpha)\bigr)
\end{aligned}
$$
이고, 그 (4)와 여기의 (1)에 의해 이것은 $(-1)^n \iota(\operatorname{Nm}_K(\alpha))$이다.

둘째 식을 위해 다음을 원소의 개수 $N$에 대한 귀납으로 보인다. $A$가 원소가 $N \ge 1$개인 유한집합이고 $c : A \to \mathbb{C}$가 함수이면, $Q_A = \prod_{x \in A}(X - c(x))$의 $N - 1$차 계수는 $-\sum_{x \in A} c(x)$이다. $N = 1$이면 $Q_A = X - c(x)$이므로 맞다. $N \ge 2$이면 $t \in A$ 하나를 잡고 $A' = A - \{t\}$로 두자. $Q_A = Q_{A'} \cdot (X - c(t))$이고 $Q_{A'}$은 차수가 $N - 1$인 모닉 다항식이므로 [[polynomial-ring|다항식환]]의 (4)의 (i)에 의해
$$
\begin{aligned}
\operatorname{coef}_{N-1}(Q_A) &= \operatorname{coef}_{N-2}(Q_{A'}) \\
&\quad - c(t)\operatorname{coef}_{N-1}(Q_{A'}) \\
&= -\sum_{x \in A'} c(x) - c(t)
\end{aligned}
$$
이고, 이것은 $-\sum_{x \in A} c(x)$이다. $A = \operatorname{Emb}(K)$, $c(\sigma) = \sigma(\alpha)$에 쓰고 (1)을 쓰면 된다.

**(6)** (i) $\alpha$가 대수적 정수이면 $g_0^{\iota}(\alpha) = 0$인 모닉 $g_0 \in \mathbb{Z}[X]$가 있다. $g_0^{\iota} \in \iota(\mathbb{Q})[X]$이므로 수체의 매장의 (1)의 (ii)에 의해 $g_0^{\iota}(\sigma(\alpha)) = 0$이고, $\sigma(\alpha)$는 대수적 정수이다. [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)에 의해 대수적 정수 전체의 집합 $\mathcal{I}$(이 증명에서 쓰는 이름)는 $1$을 포함하는 $\mathbb{C}$의 부분환이므로, (1)의 곱과 합은 $\mathcal{I}$에 속한다(가환환 값의 유한집합 위의 곱의 (5)의 (ii), 아벨군 값의 유한집합 위의 합의 (5)의 (ii)). 이 값은 $\iota(\mathbb{Q})$의 원소이므로 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $\operatorname{Nm}_K(\alpha)$와 $\operatorname{Tr}_K(\alpha)$는 정수이다.

(ii) 다항식환의 (7)의 (ii)에 의해 $\mathcal{I}[X]$는 $1$을 포함하는 $\mathbb{C}[X]$의 부분환이다. $X - \sigma(\alpha)$가 모두 $\mathcal{I}[X]$에 속하므로 $P_{\alpha} \in \mathcal{I}[X]$이다. (5)의 (i)에 의해 $P_{\alpha}$의 계수는 $\iota(\mathbb{Q})$에도 속하므로, 유리수인 대수적 정수의 (1)에 의해 모두 $\iota(\mathbb{Z})$에 속한다. 그러면 계수가 $\iota_{\mathbb{Q}}^{-1}$로 옮긴 정수인 모닉 $u \in \mathbb{Z}[X]$에 대하여 $P_{\alpha} = u^{\iota}$이다. $h$에 대해서는 수체 $M = \iota(\mathbb{Q})(\alpha)$에 같은 논법을 쓴다. $\alpha$는 $M$의 원시원이므로 $M$에서 만든 다항식이 $h$이다.

**(7)** 수체의 매장의 (8)에 의해 $\operatorname{Emb}(K)$의 원소는 서로 다른 둘 $i_K$와 $\sigma_d$이다. (1)에 의해 $\iota(\operatorname{Nm}_K(\alpha)) = \alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$이고 $\iota(\operatorname{Tr}_K(\alpha)) = \alpha + \sigma_d(\alpha) = \iota(\operatorname{Tr}_d(\alpha))$이다. $\iota$는 단사이다.
:::

## 예시와 반례

:::example[행렬로 셈한 노름과 대각합]
$X^3 - X - 1$은 유리수 근이 없으므로([[gauss-lemma|가우스 보조정리]]의 (3)에 의해 후보는 $1$과 $-1$뿐이고 값은 둘 다 $-1$입니다) [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{Q}$ 위에서 기약입니다. 그 근 하나를 복소수 $c$로 잡고 $K = \iota(\mathbb{Q})(c)$라 합시다. $c^3 = c + 1$입니다. $\alpha = \iota(2) - c$를 기저 $1, c, c^2$에 곱하면
$$
\begin{aligned}
\alpha \cdot 1 &= \iota(2) - c, \\
\alpha \cdot c &= \iota(2)c - c^2, \\
\alpha \cdot c^2 &= -1 - c + \iota(2)c^2
\end{aligned}
$$
이므로, 유리수로 되돌린 행렬은
$$
\begin{pmatrix} 2 & 0 & -1 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}
$$
입니다. 행렬식은 $2 \cdot (4 - 1) + 1 \cdot (0 - 1) = 5$이고 대각합은 $6$입니다. 곧 $\operatorname{Nm}_K(\alpha) = 5$, $\operatorname{Tr}_K(\alpha) = 6$입니다. 매장으로도 확인됩니다. $c$의 매장의 값 $r_1, r_2, r_3$은 $X^3 - X - 1$의 근이므로 $(2 - r_1)(2 - r_2)(2 - r_3) = 2^3 - 2 - 1 = 5$이고, $r_1 + r_2 + r_3 = 0$이므로 합은 $6$입니다.
:::

:::example[체를 키우면 노름이 바뀐다]
$\sqrt{2}$의 노름은 $M = \iota(\mathbb{Q})(\sqrt{2})$에서 $-2$이고, 차수가 $4$인 수체 $K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서는 (4)에 의해 $(-2)^2 = 4$입니다. $K$의 네 매장이 $\sqrt{2}$를 $\sqrt{2}$로 두 번, $-\sqrt{2}$로 두 번 보내기 때문입니다. 이때 (5)의 다항식은 $(X^2 - \iota(2))^2$이고 상수항은 $\iota(4)$입니다. 서로 다른 값 둘만 곱하면 $-2$가 되어 $K$에서의 노름과 어긋납니다.
:::

:::counterexample[노름과 대각합이 정수이지만 대수적 정수가 아닌 원소]
이차 수체에서는 노름과 대각합이 모두 정수이면 정수환의 원소였습니다. 차수가 $3$이면 그렇지 않을 수 있습니다. $g = X^3 + \tfrac{1}{2}X + 1$을 봅시다. $2g = 2X^3 + X + 2$의 유리수 근의 후보 $\pm 1, \pm 2, \pm\tfrac{1}{2}$에서 값이 모두 $0$이 아니므로 $g$는 $\mathbb{Q}$ 위에서 기약입니다. $\theta$를 $g^{\iota}$의 근이라 하고 $K = \iota(\mathbb{Q})(\theta)$라 하면, (5)에 의해 $\operatorname{Nm}_K(\theta) = -1$이고 $\operatorname{Tr}_K(\theta) = 0$으로 둘 다 정수입니다. 그러나 최소다항식의 일차 계수가 $\iota\bigl(\tfrac{1}{2}\bigr)$이므로 (6)의 (ii)에 의해 $\theta$는 대수적 정수가 아닙니다. 차수가 $2$이면 최소다항식의 계수가 노름과 대각합뿐이지만, 차수가 $3$ 이상이면 그 사이의 계수도 보아야 합니다.
:::

## 확인 질문

:::check[대각합이 0 이면 α 는 0 일까요?]
차수가 $1$인 수체에서는 그렇지만 일반적으로는 아닙니다. $\iota(\mathbb{Q})(\sqrt{2})$에서 $\operatorname{Tr}_K(\sqrt{2}) = 0$입니다. 노름은 (3)에 의해 $0$에서만 $0$이 되지만, 대각합은 매장의 값의 합이라 서로 지워질 수 있습니다. 다만 $\iota(\mathbb{Q})$의 원소 $\iota(q)$에서는 $\operatorname{Tr}_K(\iota(q)) = nq$이므로 $q = 0$일 때만 $0$입니다.
:::

:::check[차수가 5 인 수체에서 노름이 −32 인 원소를 하나 들 수 있을까요?]
$\iota(-2)$가 그렇습니다. (2)에 의해 $\operatorname{Nm}_K(\iota(-2)) = (-2)^5 = -32$입니다. 차수가 짝수이면 유리수를 옮긴 원소의 노름은 $q^n$이라 음수가 될 수 없습니다. 이때 음의 노름은 $\iota(\mathbb{Q})$ 밖의 원소에서만 나올 수 있고, $\iota(\mathbb{Q})(\sqrt{2})$의 $\sqrt{2}$가 그 예입니다.
:::
