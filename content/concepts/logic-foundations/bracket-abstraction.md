---
title: 괄호 추상화
title_en: Bracket Abstraction
aliases: [조합항의 추상화, 조합 완전성, 람다 별 추상화, bracket abstraction, derived lambda abstractor, combinatory abstraction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 조합항 M 과 변수 x 에서, x 가 나오지 않으면서 N 을 주면 M 의 x 자리에 N 을 넣은 것으로 가는 조합항을 만든다. 그래서 변수를 묶는 기호가 없어도 조합항으로 쓸 수 있는 식은 모두 조합항 하나로 계산된다. 이 추상화는 다른 변수에 넣는 대입과 등호로 자리를 바꾸지만, 약한 동치를 보존하지는 않는다.
requires: [combinatory-term-and-weak-reduction, weak-reduction-is-confluent, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "5.2절 Combinatory completeness, Theorem 5.1 의 증명, p.41–42; 5.3절, Remark 5.3, p.42; 5.4절 The failure of soundness for combinatory algebras, Example 5.8, p.44"
    checked: original
    note: "출처는 조합 대수의 원소를 계수로 하는 다항식에서 같은 연산을 정하고 등식으로 적는다. 출처는 적용에서 x 가 나오는지와 관계없이 늘 s 를 쓰고, 이 항목은 x 가 나오지 않는 조합항을 통째로 𝐊에 맡긴다. (6)의 두 조합항은 Example 5.8 의 것이다. '두 변수를 묶기'는 5.2절의 Example 5.2 (d)(p.41)의 sii 를 쓴다. (2)에 해당하는 등식은 Remark 5.3 에 있다."
  - ref: cslib-lean
    loc: "Cslib/Languages/CombinatoryLogic/Basic.lean:72–82, Polynomial.elimVar; 91, elimVar_correct; 121, toSKI; 127, toSKI_correct"
    checked: original
    note: "괄호 추상화라는 이름은 이 파일의 bracket abstraction 이다. 출처도 적용에서 늘 S 를 쓰고, 여러 변수를 하나씩 없애 (5)에 해당하는 것을 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 조합항과 순수한 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
조합항, $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$, $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$는 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 것이다. $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $M[N/x]$, $M[N_1/x_1, \dots, N_k/x_k]$, $\sigma[n := N]$은 [[named-abstraction|이름 있는 추상화]]의 것이다. $M$, $N$, $P$, $Q$와 첨자를 붙인 것은 조합항이고, $x = v_n$과 $y = v_p$는 변수이다. 아래에 나오는 대입 $\sigma$의 값은 모두 조합항이라 한다.

**괄호 추상화.** 변수 $x$마다 $\mathrm{CL}$에서 $\mathrm{CL}$로의 함수로서, $M$에서의 값을 $\lambda^* x.M$으로 쓸 때 다음을 만족하는 것이 정확히 하나 있다.
$$
\begin{aligned}
\lambda^* x.M &= \mathbf{K}M \\
&\quad (x \notin \operatorname{FV}(M)), \\
\lambda^* x.x &= \mathbf{I}, \\
\lambda^* x.PQ &= \mathbf{S}(\lambda^* x.P)(\lambda^* x.Q) \\
&\quad (x \in \operatorname{FV}(PQ))
\end{aligned}
$$
$\lambda^* x.M$을 $M$에서 $x$를 **괄호 추상화**(bracket abstraction)한 조합항이라 한다. $\lambda^* x.$ 뒤는 될 수 있는 대로 오른쪽 끝까지 이어지고, $k \ge 1$이고 $x_1, \dots, x_k$가 서로 다른 변수이면 $\lambda^* x_1 \cdots x_k.M$은 $\lambda^* x_1.(\cdots(\lambda^* x_k.M)\cdots)$이다. $\lambda^*$는 기호열에 나오는 기호가 아니라 조합항을 만드는 연산의 이름이다.

다음이 성립한다.

1. (자유 변수) $\operatorname{FV}(\lambda^* x.M) = \operatorname{FV}(M) - \{x\}$이다.
2. (인수를 주면 대입이 된다) $(\lambda^* x.M)N \twoheadrightarrow_{\mathrm{w}} M[N/x]$이다. 더 일반적으로 모든 $\sigma$에서
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda^* x.M)N \\
   &\quad \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma[n := N]}(M)
   \end{aligned}
   $$
   이다.
3. (대입과 자리바꿈) $m \in \operatorname{FV}(M)$이고 $m \ne n$인 모든 $m$에서 $y \notin \operatorname{FV}(\sigma(m))$이면
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda^* x.M) \\
   &\quad = \lambda^* y.\bigl(\operatorname{sub}_{\sigma[n := y]}(M)\bigr)
   \end{aligned}
   $$
   이다. 특히 다음이 성립한다.
   - (i) $x$와 $y$가 다르고 $x \notin \operatorname{FV}(N)$이면 $(\lambda^* x.M)[N/y] = \lambda^* x.(M[N/y])$이다.
   - (ii) $y \notin \operatorname{FV}(\lambda^* x.M)$이면 $\lambda^* x.M = \lambda^* y.(M[y/x])$이다.
   - (iii) $\xi$가 이름 바꾸기이고 $m \in \operatorname{FV}(M)$, $m \ne n$인 모든 $m$에서 $\xi(m) \ne \xi(n)$이면 $\operatorname{ren}_\xi(\lambda^* v_n.M) = \lambda^* v_{\xi(n)}.\operatorname{ren}_\xi(M)$이다.
4. (인수를 준 뒤에는 같다) $M =_{\mathrm{w}} N$이면 모든 $P$에서 $(\lambda^* x.M)P =_{\mathrm{w}} (\lambda^* x.N)P$이다.
5. (조합 완전성) $k \ge 1$이고 $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$가 서로 다른 변수이면
   $$
   \begin{aligned}
   &(\lambda^* x_1 \cdots x_k.M)N_1 \cdots N_k \\
   &\quad \twoheadrightarrow_{\mathrm{w}} M[N_1/x_1, \dots, N_k/x_k]
   \end{aligned}
   $$
   이다. $M$의 자유 변수가 모두 $x_1, \dots, x_k$ 가운데 있으면 $\lambda^* x_1 \cdots x_k.M$은 닫힌 항이다.
6. (추상화는 약한 동치를 보존하지 않는다) $\mathbf{I}x =_{\mathrm{w}} x$이지만, $\lambda^* x.\mathbf{I}x = \mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$와 $\lambda^* x.x = \mathbf{I}$는 약한 동치가 아니다.
:::

:::english
Combinatory terms, $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$, $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$ are as in "combinatory terms and weak reduction". $\operatorname{ren}_\xi$ and $\operatorname{sub}_\sigma$ are as in "renaming and simultaneous substitution", $\operatorname{FV}$ is as in "free variables of a lambda term", and $M[N/x]$, $M[N_1/x_1, \dots, N_k/x_k]$, $\sigma[n := N]$ are as in "named abstraction". $M$, $N$, $P$, $Q$, with or without subscripts, are combinatory terms, and $x = v_n$ and $y = v_p$ are variables. All values of the substitutions $\sigma$ below are assumed to be combinatory terms.

**Bracket abstraction.** For each variable $x$ there is exactly one function from $\mathrm{CL}$ to $\mathrm{CL}$ such that, writing $\lambda^* x.M$ for its value at $M$,
$$
\begin{aligned}
\lambda^* x.M &= \mathbf{K}M \\
&\quad (x \notin \operatorname{FV}(M)), \\
\lambda^* x.x &= \mathbf{I}, \\
\lambda^* x.PQ &= \mathbf{S}(\lambda^* x.P)(\lambda^* x.Q) \\
&\quad (x \in \operatorname{FV}(PQ)).
\end{aligned}
$$
The combinatory term $\lambda^* x.M$ is called the **bracket abstraction** of $x$ from $M$. What follows $\lambda^* x.$ extends as far to the right as possible, and if $k \ge 1$ and $x_1, \dots, x_k$ are distinct variables, then $\lambda^* x_1 \cdots x_k.M$ is $\lambda^* x_1.(\cdots(\lambda^* x_k.M)\cdots)$. Here $\lambda^*$ is not a symbol occurring in strings but the name of an operation producing combinatory terms.

The following hold.

1. (Free variables) $\operatorname{FV}(\lambda^* x.M) = \operatorname{FV}(M) - \{x\}$.
2. (Applying gives substitution) $(\lambda^* x.M)N \twoheadrightarrow_{\mathrm{w}} M[N/x]$. More generally, for every $\sigma$,
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda^* x.M)N \\
   &\quad \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma[n := N]}(M).
   \end{aligned}
   $$
3. (Exchange with substitution) If $y \notin \operatorname{FV}(\sigma(m))$ for every $m \in \operatorname{FV}(M)$ with $m \ne n$, then
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda^* x.M) \\
   &\quad = \lambda^* y.\bigl(\operatorname{sub}_{\sigma[n := y]}(M)\bigr).
   \end{aligned}
   $$
   In particular the following hold.
   - (i) If $x$ and $y$ are different and $x \notin \operatorname{FV}(N)$, then $(\lambda^* x.M)[N/y] = \lambda^* x.(M[N/y])$.
   - (ii) If $y \notin \operatorname{FV}(\lambda^* x.M)$, then $\lambda^* x.M = \lambda^* y.(M[y/x])$.
   - (iii) If $\xi$ is a renaming with $\xi(m) \ne \xi(n)$ for every $m \in \operatorname{FV}(M)$ with $m \ne n$, then $\operatorname{ren}_\xi(\lambda^* v_n.M) = \lambda^* v_{\xi(n)}.\operatorname{ren}_\xi(M)$.
4. (Equal after application) If $M =_{\mathrm{w}} N$, then $(\lambda^* x.M)P =_{\mathrm{w}} (\lambda^* x.N)P$ for every $P$.
5. (Combinatory completeness) If $k \ge 1$ and $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$ are distinct variables, then
   $$
   \begin{aligned}
   &(\lambda^* x_1 \cdots x_k.M)N_1 \cdots N_k \\
   &\quad \twoheadrightarrow_{\mathrm{w}} M[N_1/x_1, \dots, N_k/x_k].
   \end{aligned}
   $$
   If all free variables of $M$ are among $x_1, \dots, x_k$, then $\lambda^* x_1 \cdots x_k.M$ is closed.
6. (Abstraction does not preserve weak equivalence) $\mathbf{I}x =_{\mathrm{w}} x$, but $\lambda^* x.\mathbf{I}x = \mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$ and $\lambda^* x.x = \mathbf{I}$ are not weakly equivalent.
:::

## 직관

변수를 묶는 기호가 없는데 함수를 어떻게 만들까요? $x$가 든 식 $M$을 받아, $x$에 넣을 값을 나중에 받는 기계로 바꾸면 됩니다. 식을 안쪽까지 훑으며 값이 필요한 곳으로 값을 보내는 배관을 놓는 일입니다. $x$ 자리에는 받은 값을 그대로 내놓는 $\mathbf{I}$를, $x$가 없는 부분에는 받은 값을 버리는 $\mathbf{K}$를, 적용이 있는 곳에는 받은 값을 양쪽으로 나누는 $\mathbf{S}$를 답니다. 값이 들어오면 배관을 따라 흘러 필요한 곳에 닿습니다. 이것이 (2)입니다.

(5)는 두 부품이 충분하다는 말입니다. 변수와 $\mathbf{S}$, $\mathbf{K}$로 적을 수 있는 식이면 어떤 것이든, 인수를 차례로 받아 그 식을 계산하는 닫힌 조합항이 있습니다.

(3)은 정의를 이렇게 고른 덕분입니다. $x$가 없는 부분을 더 쪼개지 않고 통째로 $\mathbf{K}$에 맡기면, 그 부분이 변수이든 긴 식이든 배관의 모양이 같습니다. 그래서 다른 변수에 무엇을 넣고 나서 배관을 놓아도, 배관을 놓고 나서 넣어도 같은 조합항이 됩니다.

(6)은 $\lambda^*$가 진짜 $\lambda$와 다른 점입니다. 배관은 식의 겉모양을 보고 놓으므로, 계산하면 같아지는 두 식에서도 배관은 다를 수 있습니다. 값을 넣으면 같은 결과가 나오지만((4)), 값을 넣기 전의 두 기계는 약한 동치가 아닐 수 있습니다.

## 증명

:::idea
모든 주장을 조합항에 대한 귀납법으로 보이고, 정의의 세 경우를 그대로 따라갑니다. (3)에서는 대입한 뒤에도 같은 경우에 있다는 것을 먼저 확인합니다.
:::

:::hint
(2)를 $M$에 대한 귀납법으로 보일 때 $\sigma$를 붙여 두면 (5)가 거저 나옵니다. $\operatorname{sub}_\sigma(\mathbf{S}(\lambda^* x.P)(\lambda^* x.Q))N$에서 $\mathbf{S}$를 한 번 움직여 보세요.
:::

:::hint
(3)에서 $x \in \operatorname{FV}(M)$인 것과 $y \in \operatorname{FV}(\operatorname{sub}_{\sigma[n := y]}(M))$인 것이 같은 말임을 보이세요. 가정이 쓰이는 곳이 여기입니다.
:::

:::proof
조합항과 약한 축약의 진술을 "조합항의 (2)", 람다 항의 자유 변수의 진술을 "FV 의 (3)"처럼 인용한다.

**하나로 정해진다.** 조합항의 (2)를 $Y = \mathrm{CL}$에 쓴다. $h(n) = \mathbf{I}$, $m \ne n$이면 $h(m) = \mathbf{K}v_m$으로 두고, $\mathbf{S}$와 $\mathbf{K}$에서의 값은 $\mathbf{K}\mathbf{S}$와 $\mathbf{K}\mathbf{K}$로 둔다. $G((P, A), (Q, B))$는 $x \in \operatorname{FV}(PQ)$이면 $\mathbf{S}AB$, 아니면 $\mathbf{K}(PQ)$이다. 이 함수에 대한 재귀의 등식은 정의의 세 등식과 같은 말이다. 원자 항 가운데 $x$가 자유롭게 나오는 것은 $x$뿐이고, 적용은 둘째 줄에 해당하지 않기 때문이다.

아래의 귀납은 조합항의 (1)의 것이고, $M$이 다음 가운데 정확히 하나라는 것을 쓴다. (가) $x \notin \operatorname{FV}(M)$. (나) $M = x$. (다) $M = PQ$이고 $x \in \operatorname{FV}(M)$. 귀납 가정은 (다)에서만 쓴다.

**(1)** (가)에서 $\operatorname{FV}(\mathbf{K}M) = \operatorname{FV}(M) = \operatorname{FV}(M) - \{x\}$이다. (나)에서 $\operatorname{FV}(\mathbf{I}) = \emptyset$이다. (다)에서 귀납 가정에 의해 $\operatorname{FV}(\lambda^* x.PQ)$는 $\operatorname{FV}(P) - \{x\}$와 $\operatorname{FV}(Q) - \{x\}$의 합집합이다.

**(2)** 일반적인 식을 보인다. $\sigma = v$로 두면 $\operatorname{sub}_v(\lambda^* x.M) = \lambda^* x.M$이고([[composition-of-substitutions|대입의 합성]]의 (1)) $M[N/x] = \operatorname{sub}_{v[n := N]}(M)$이므로 첫째 식이 나온다. $\sigma' = \sigma[n := N]$이라 하자.

(가)에서 왼쪽은 $\mathbf{K}\operatorname{sub}_\sigma(M)N$이고 $\operatorname{sub}_\sigma(M)$으로 간다. $\operatorname{FV}(M)$ 위에서 $\sigma$와 $\sigma'$의 값이 같으므로 FV 의 (2)에 의해 이것은 $\operatorname{sub}_{\sigma'}(M)$이다. (나)에서 $\mathbf{I}N \twoheadrightarrow_{\mathrm{w}} N = \sigma'(n)$이다(조합항의 (9)). (다)에서는 귀납 가정과 조합항의 (5)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\lambda^* x.PQ)N \\
&= \mathbf{S}\operatorname{sub}_\sigma(\lambda^* x.P)\operatorname{sub}_\sigma(\lambda^* x.Q)N \\
&\to_{\mathrm{w}} \operatorname{sub}_\sigma(\lambda^* x.P)N \\
&\qquad (\operatorname{sub}_\sigma(\lambda^* x.Q)N) \\
&\twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma'}(P)\operatorname{sub}_{\sigma'}(Q) \\
&= \operatorname{sub}_{\sigma'}(PQ)
\end{aligned}
$$
이다.

**(3)** $\sigma' = \sigma[n := y]$라 하자. 먼저 가정을 만족하는 $M$에서
$$
\begin{gathered}
x \in \operatorname{FV}(M) \text{인 것은 정확히} \\
y \in \operatorname{FV}(\operatorname{sub}_{\sigma'}(M)) \text{일 때이다.}
\end{gathered}
\quad (*)
$$
FV 의 (3)에 의해 $\operatorname{FV}(\operatorname{sub}_{\sigma'}(M))$은 $m \in \operatorname{FV}(M)$에 대한 $\operatorname{FV}(\sigma'(m))$의 합집합이다. $m = n$이면 $\sigma'(n) = y$이고, $m \ne n$이면 가정에 의해 $y \notin \operatorname{FV}(\sigma(m)) = \operatorname{FV}(\sigma'(m))$이기 때문이다.

(가)에서 $\operatorname{FV}(M)$ 위에서 $\sigma$와 $\sigma'$의 값이 같으므로 $\operatorname{sub}_\sigma(M) = \operatorname{sub}_{\sigma'}(M)$이다. $(*)$에 의해 $\lambda^* y.\operatorname{sub}_{\sigma'}(M) = \mathbf{K}\operatorname{sub}_{\sigma'}(M)$이고, 이것은 $\operatorname{sub}_\sigma(\mathbf{K}M)$이다. (나)에서 $\operatorname{sub}_\sigma(\mathbf{I}) = \mathbf{I} = \lambda^* y.y$이다. (다)에서 가정은 $P$와 $Q$에서도 성립하고, $(*)$에 의해 $y \in \operatorname{FV}(\operatorname{sub}_{\sigma'}(PQ))$이므로 귀납 가정에 의해
$$
\begin{aligned}
&\lambda^* y.\operatorname{sub}_{\sigma'}(PQ) \\
&= \mathbf{S}(\lambda^* y.\operatorname{sub}_{\sigma'}(P)) \\
&\qquad (\lambda^* y.\operatorname{sub}_{\sigma'}(Q)) \\
&= \mathbf{S}\operatorname{sub}_\sigma(\lambda^* x.P)\operatorname{sub}_\sigma(\lambda^* x.Q) \\
&= \operatorname{sub}_\sigma(\lambda^* x.PQ)
\end{aligned}
$$
이다.

(i)은 진술의 $y$를 $x$로, $\sigma$를 $v[p := N]$으로 둔 것이다. $m \ne n$이면 $\sigma(m)$은 $N$이거나 $v_m$이므로 $x$가 자유롭게 나오지 않고, $n \ne p$이므로 $\sigma[n := x] = \sigma$이다. (ii)는 $\sigma = v$로 둔 것이다. (1)에 의해 $y \notin \operatorname{FV}(M) - \{x\}$이므로 $m \in \operatorname{FV}(M)$, $m \ne n$이면 $v_m \ne y$이다. (iii)은 $\sigma$를 $m$에서 값이 $v_{\xi(m)}$인 대입으로, $y$를 $v_{\xi(n)}$으로 둔 것이다. 이때 $\sigma[n := y] = \sigma$이고 대입의 합성의 (1)에 의해 $\operatorname{sub}_\sigma = \operatorname{ren}_\xi$이다.

**(4)** (2)와 조합항의 (6)에 의해 $(\lambda^* x.M)P =_{\mathrm{w}} M[P/x] =_{\mathrm{w}} N[P/x] =_{\mathrm{w}} (\lambda^* x.N)P$이다.

**(5)** 모든 $\sigma$에서
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\lambda^* x_1 \cdots x_k.M)N_1 \cdots N_k \\
&\quad \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma'}(M)
\end{aligned}
$$
임을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $\sigma'$은 $n_i$에서 값이 $N_i$이고 나머지 $m$에서 값이 $\sigma(m)$인 대입이다. $\sigma = v$로 두면 구하는 식이다. $k = 1$이면 (2)이다. $k$에서 성립한다고 하고 $L = \lambda^* x_2 \cdots x_{k+1}.M$이라 하자. (2)에 의해 $\operatorname{sub}_\sigma(\lambda^* x_1.L)N_1 \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_\rho(L)$이고 $\rho = \sigma[n_1 := N_1]$이다. 양변을 $N_2, \dots, N_{k+1}$에 차례로 적용하고 귀납 가정을 $\rho$에 쓴다. $n_1$은 $n_2, \dots, n_{k+1}$과 다르므로 얻는 대입은 $k + 1$일 때의 $\sigma'$이다. 닫힌 항이라는 것은 (1)을 $k$번 쓴 것이다.

**(6)** 조합항의 (9)에 의해 $\mathbf{I}x =_{\mathrm{w}} x$이다. $x \in \operatorname{FV}(\mathbf{I}x)$이고 $x \notin \operatorname{FV}(\mathbf{I})$이므로 $\lambda^* x.\mathbf{I}x = \mathbf{S}(\lambda^* x.\mathbf{I})(\lambda^* x.x) = \mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$이다. $\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$와 $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$는 조합항의 (8)에 의해 정규형이고, 둘째 인수가 $\mathbf{I}$와 $\mathbf{K}$로 다르므로 다른 항이다. [[weak-reduction-is-confluent|약한 축약의 합류]]의 (2)에 의해 약한 동치가 아니다.
:::

## 예시와 반례

:::example[두 변수를 묶기]
$x$와 $y$가 서로 다른 변수일 때 $\lambda^* x.xx = \mathbf{S}\mathbf{I}\mathbf{I}$입니다. 또 $\lambda^* y.yx = \mathbf{S}\mathbf{I}(\mathbf{K}x)$이고, 여기서 $x$를 묶으면
$$
\begin{aligned}
&\lambda^* xy.yx \\
&\quad = \lambda^* x.\mathbf{S}\mathbf{I}(\mathbf{K}x) \\
&\quad = \mathbf{S}(\mathbf{K}(\mathbf{S}\mathbf{I}))(\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I})
\end{aligned}
$$
입니다. $\mathbf{S}\mathbf{I}$에는 $x$가 없으므로 통째로 $\mathbf{K}$에 맡겼습니다. (5)에 의해 이 조합항에 $M$, $N$을 주면 $NM$으로 갑니다.
:::

:::example[λ*xy.x 와 𝐊]
$\lambda^* y.x = \mathbf{K}x$이므로 $\lambda^* xy.x = \lambda^* x.\mathbf{K}x = \mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$입니다. 두 인수를 주면 $\mathbf{K}$와 똑같이 앞의 것을 남기지만, 둘 다 정규형이고 서로 다른 항이므로 $\mathbf{K}$와 약한 동치가 아닙니다. 괄호 추상화가 주는 조합항이 같은 일을 하는 가장 짧은 조합항이라는 보장은 없습니다.
:::

:::counterexample[적용마다 𝐒 를 쓰면 (3)의 등호가 깨지는 예]
$x$가 나오지 않는 적용에서도 늘 $\mathbf{S}$를 쓰도록 정의를 바꾸었다고 합시다. $x$, $y$, $z$, $w$는 서로 다른 변수입니다. 조합항 $y$에서 $x$를 묶으면 $\mathbf{K}y$이고, 여기에 $y$ 대신 $zw$를 넣으면 $\mathbf{K}(zw)$입니다. 순서를 바꾸어 $y$에 $zw$를 먼저 넣은 다음 $x$를 묶으면, 바꾼 정의에서는 $\mathbf{S}(\mathbf{K}z)(\mathbf{K}w)$가 되어 앞의 것과 다릅니다. 이 항목의 정의에서는 두 쪽이 모두 $\mathbf{K}(zw)$입니다.
:::

:::counterexample[붙잡히는 대입에서는 자리를 바꿀 수 없다]
$x$와 $y$가 서로 다르면 $(\lambda^* x.y)[x/y] = (\mathbf{K}y)[x/y] = \mathbf{K}x$이지만 $\lambda^* x.(y[x/y]) = \lambda^* x.x = \mathbf{I}$입니다. (3)의 (i)에서 $x \notin \operatorname{FV}(N)$이라는 조건이 깨진 경우입니다. 조합항 안에는 묶인 변수가 없지만, $\lambda^* x$를 만드는 순간에는 $x$가 묶인 것처럼 움직입니다.
:::

## 확인 질문

:::check[$x$와 $y$가 서로 다를 때 $\lambda^* x.(\mathbf{K}xy)$는 정규형인가?]
$\mathbf{K}xy = (\mathbf{K}x)y$에는 $x$가 나오므로 $\mathbf{S}(\lambda^* x.\mathbf{K}x)(\mathbf{K}y) = \mathbf{S}(\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I})(\mathbf{K}y)$입니다. 이것은 정규형입니다. $\mathbf{K}xy$ 자체는 정규형이 아닌데도, 추상화하면 $\mathbf{K}$와 그 인수 사이에 $\mathbf{S}$가 끼어 줄일 자리가 없어집니다.
:::

:::check[$x \notin \operatorname{FV}(M)$일 때 $\lambda^* x.Mx$는 $M$과 같은가?]
아닙니다. $\mathbf{S}(\mathbf{K}M)\mathbf{I}$입니다. 인수 $N$을 주면 $\mathbf{K}MN(\mathbf{I}N) \twoheadrightarrow_{\mathrm{w}} MN$이 되어 $M$에 $N$을 준 것과 같은 일을 합니다. $M = \mathbf{K}$이면 $\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$와 $\mathbf{K}$는 약한 동치가 아닙니다.
:::
