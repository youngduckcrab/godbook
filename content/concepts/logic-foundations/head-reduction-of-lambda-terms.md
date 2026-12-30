---
title: 머리 축약
title_en: Head Reduction of Lambda Terms
aliases: [람다 항의 머리 축약, 약한 머리 축약, 이름 부름 축약, head reduction, weak head reduction, call-by-name reduction]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항의 맨 앞에 있는 레덱스만 줄이고 인수 안과 λ 아래는 건드리지 않는 축약이 머리 축약이다. 나가는 걸음이 많아야 하나라서 갈 길이 하나로 정해지고, 대입을 하거나 뒤에 인수를 덧붙여도 걸음이 그대로 남는다. 인수를 여러 개 받는 항의 머리 축약을 계산한다.
requires: [beta-reduction, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, named-abstraction, closure-under-operations, relation, mathematical-induction]
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/CallByName.lean:29, CBN; :42, CBN.step_to_redex; :54, CBN.steps_app_l_cong; :72, CBN.step_subst; :79, CBN.steps_subst"
    checked: original
    note: "출처는 이 관계를 Call-by-Name evaluation 이라 부르고, 레덱스를 줄이는 규칙과 적용의 왼쪽을 줄이는 규칙으로 정한다. (3)의 이름 하나에 넣는 대입과 인수 하나를 덧붙이는 부분이 출처의 두 정리이고, 이 항목은 그것을 동시 대입과 여러 인수로 적었다. 출처는 묶인 변수만 지표로 쓰고 이 항목은 모든 변수를 지표로 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
변수 $v_n$, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, 머리와 인수, $MN_1 \cdots N_k$는 람다 항 항목의 것이고, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\lambda x.M$, $M[N/x]$, 한꺼번에 넣기, $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\to_\beta$, $\twoheadrightarrow_\beta$, $B_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것이고, 관계 $\to$에서 정한 $\to^n$, $\twoheadrightarrow$, 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$, $L$, $P$, $Q$와 첨자를 붙인 것은 항이고 $k$, $m$, $n$, $t$는 수이다.

**머리 축약.** $\Lambda \times \Lambda$ 위의 규칙 가운데 전제가 $(M, M')$ 하나이고 결론이 $(MN, M'N)$인 것 전체를 생각한다. 여기서 $M$, $M'$, $N$은 모든 항이다. $B_\beta$의 이 규칙들에 대한 [[closure-under-operations|닫힘]]을 $\to_{\mathrm h}$로 쓰고, $M \to_{\mathrm h} M'$이면 $M$이 $M'$으로 **머리 축약**(head reduction)의 한 걸음에 간다고 한다. $\to_{\mathrm h}$에 대한 $\to^n$과 $\twoheadrightarrow$를 $\to_{\mathrm h}^n$, $\twoheadrightarrow_{\mathrm h}$로 쓴다. $\lambda$ 아래와 적용의 오른쪽을 줄이는 규칙은 없다.

다음이 성립한다.

1. (한 걸음의 꼴) $M \to_{\mathrm h} P$이면 $M \to_\beta P$이다. 원자 항과 추상화에서 나가는 $\to_{\mathrm h}$의 걸음은 없다. $MN \to_{\mathrm h} P$인 것은 정확히 다음 가운데 하나가 성립할 때이고, 둘이 함께 성립하지는 않는다.
   - (i) $M = \lambda L$이고 $P = L[N]$인 $L$이 있다.
   - (ii) $M \to_{\mathrm h} M'$이고 $P = M'N$인 $M'$이 있다.
2. (맨 앞의 레덱스) $M \to_{\mathrm h} P$인 것은 정확히
   $$
   \begin{gathered}
   M = (\lambda L)N N_1 \cdots N_k, \\
   P = L[N] N_1 \cdots N_k
   \end{gathered}
   $$
   인 $L$, $N$, $k$, $N_1, \dots, N_k$가 있을 때이다. 항 $M$마다 $M \to_{\mathrm h} P$인 $P$는 많아야 하나이다. $M$이 $\to_{\mathrm h}$에 대한 정규형인 것은 정확히 $M$이 추상화이거나, 원자 항 $a$와 항 $N_1, \dots, N_k$로 $M = aN_1 \cdots N_k$의 꼴일 때이다.
3. (대입과 덧붙인 인수) $M \to_{\mathrm h}^n M'$이면 모든 대입 $\sigma$, 이름 바꾸기 $\xi$, 항 $N_1, \dots, N_k$에서
   $$
   \begin{gathered}
   \operatorname{sub}_\sigma(M) \to_{\mathrm h}^n \operatorname{sub}_\sigma(M'), \\
   \operatorname{ren}_\xi(M) \to_{\mathrm h}^n \operatorname{ren}_\xi(M'), \\
   MN_1 \cdots N_k \to_{\mathrm h}^n M'N_1 \cdots N_k
   \end{gathered}
   $$
   이다. 특히 $M[N] \to_{\mathrm h}^n M'[N]$이고 모든 변수 $x$에서 $M[N/x] \to_{\mathrm h}^n M'[N/x]$이다. $\to_{\mathrm h}^n$을 모두 $\twoheadrightarrow_{\mathrm h}$로 바꾸어도 성립한다.
4. (갈 길이 하나인 관계) $A$가 집합이고 $\to$가 $A$ 위의 [[relation|관계]]이며, $A$의 원소 $a$마다 $a \to b$인 $b$가 많아야 하나라고 하자. $a$, $b$, $c$는 $A$의 원소이다. (2)에 의해 $\Lambda$ 위의 $\to_{\mathrm h}$가 그런 관계이다.
   - (i) $a \to^m b$이고 $a \to^n c$이며 $m \le n$이면 $b \to^{n-m} c$이다. 따라서 $a \twoheadrightarrow b$이고 $a \twoheadrightarrow c$이면 $b \twoheadrightarrow c$이거나 $c \twoheadrightarrow b$이다.
   - (ii) $a \to^m b$이고 $b$가 정규형이며 $a \to^n c$이면 $n \le m$이고 $c \to^{m-n} b$이다. 특히 이런 $m$과 정규형 $b$는 $a$에 대하여 하나뿐이다.
   - (iii) $a$가 정규형을 갖지 않는 것은 정확히 모든 $n$에서 $a \to^n c$인 $c$가 있을 때이다.
   - (iv) $a_0, a_1, a_2, \dots$가 $A$의 원소의 열이고, 모든 $t$에서 $a_t \to^m a_{t+1}$인 $m \ge 1$이 있으면, 모든 $n$에서 $a_0 \to^n c$인 $c$가 있다.
5. (인수 여러 개) $k \ge 1$이고 $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$가 서로 다르면
   $$
   \begin{aligned}
   &(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^k M[N_1/x_1, \dots, N_k/x_k]
   \end{aligned}
   $$
   이다. 더 일반적으로, $\sigma$가 대입이고 $\sigma'$이 $n_i$에서 값이 $N_i$이고 나머지 $m$에서 값이 $\sigma(m)$인 대입이면
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^k \operatorname{sub}_{\sigma'}(M)
   \end{aligned}
   $$
   이다.
6. (네 닫힌 항) $\mathsf{I}M \to_{\mathrm h} M$, $\mathsf{K}MN \to_{\mathrm h}^2 M$, $\mathsf{S}MNP \to_{\mathrm h}^3 MP(NP)$, $\boldsymbol{\Omega} \to_{\mathrm h} \boldsymbol{\Omega}$이다.
:::

:::english
Variables $v_n$, atomic terms, lambda terms and their set $\Lambda$, heads and arguments, and $MN_1 \cdots N_k$ are as in "lambda term"; $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$ are as in "renaming and simultaneous substitution"; $\lambda x.M$, $M[N/x]$, simultaneous replacement of several variables, $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$ are as in "named abstraction". $\to_\beta$, $\twoheadrightarrow_\beta$, $B_\beta$, $\boldsymbol{\Omega}$ are as in "beta reduction", and $\to^n$, $\twoheadrightarrow$ and normal forms for a relation $\to$ are as in "confluent relation". $M$, $N$, $L$, $P$, $Q$, with or without subscripts, are terms, and $k$, $m$, $n$, $t$ are numbers.

**Head reduction.** Consider all rules on $\Lambda \times \Lambda$ with the single premise $(M, M')$ and conclusion $(MN, M'N)$, where $M$, $M'$, $N$ range over all terms. The closure of $B_\beta$ under these rules is written $\to_{\mathrm h}$, and if $M \to_{\mathrm h} M'$ we say that $M$ goes to $M'$ in one step of **head reduction**. The relations $\to^n$ and $\twoheadrightarrow$ for $\to_{\mathrm h}$ are written $\to_{\mathrm h}^n$ and $\twoheadrightarrow_{\mathrm h}$. There is no rule for reducing under $\lambda$ or on the right of an application.

The following hold.

1. (Shape of a step) If $M \to_{\mathrm h} P$, then $M \to_\beta P$. No step of $\to_{\mathrm h}$ leaves an atomic term or an abstraction. $MN \to_{\mathrm h} P$ exactly when one of the following holds, and they never hold together.
   - (i) There is $L$ with $M = \lambda L$ and $P = L[N]$.
   - (ii) There is $M'$ with $M \to_{\mathrm h} M'$ and $P = M'N$.
2. (The redex at the front) $M \to_{\mathrm h} P$ exactly when there are $L$, $N$, $k$, $N_1, \dots, N_k$ with
   $$
   \begin{gathered}
   M = (\lambda L)N N_1 \cdots N_k, \\
   P = L[N] N_1 \cdots N_k.
   \end{gathered}
   $$
   For each term $M$ there is at most one $P$ with $M \to_{\mathrm h} P$. $M$ is a normal form for $\to_{\mathrm h}$ exactly when $M$ is an abstraction or has the form $M = aN_1 \cdots N_k$ with an atomic term $a$ and terms $N_1, \dots, N_k$.
3. (Substitution and added arguments) If $M \to_{\mathrm h}^n M'$, then for every substitution $\sigma$, renaming $\xi$ and terms $N_1, \dots, N_k$,
   $$
   \begin{gathered}
   \operatorname{sub}_\sigma(M) \to_{\mathrm h}^n \operatorname{sub}_\sigma(M'), \\
   \operatorname{ren}_\xi(M) \to_{\mathrm h}^n \operatorname{ren}_\xi(M'), \\
   MN_1 \cdots N_k \to_{\mathrm h}^n M'N_1 \cdots N_k.
   \end{gathered}
   $$
   In particular $M[N] \to_{\mathrm h}^n M'[N]$, and $M[N/x] \to_{\mathrm h}^n M'[N/x]$ for every variable $x$. All this remains true with $\twoheadrightarrow_{\mathrm h}$ in place of $\to_{\mathrm h}^n$ throughout.
4. (Relations with only one way to go) Let $A$ be a set and $\to$ a relation on $A$ such that for each element $a$ of $A$ there is at most one $b$ with $a \to b$. Let $a$, $b$, $c$ be elements of $A$. By (2), $\to_{\mathrm h}$ on $\Lambda$ is such a relation.
   - (i) If $a \to^m b$, $a \to^n c$ and $m \le n$, then $b \to^{n-m} c$. Hence if $a \twoheadrightarrow b$ and $a \twoheadrightarrow c$, then $b \twoheadrightarrow c$ or $c \twoheadrightarrow b$.
   - (ii) If $a \to^m b$, $b$ is a normal form and $a \to^n c$, then $n \le m$ and $c \to^{m-n} b$. In particular such an $m$ and such a normal form $b$ are unique for $a$.
   - (iii) $a$ has no normal form exactly when for every $n$ there is $c$ with $a \to^n c$.
   - (iv) If $a_0, a_1, a_2, \dots$ is a sequence of elements of $A$ and for every $t$ there is $m \ge 1$ with $a_t \to^m a_{t+1}$, then for every $n$ there is $c$ with $a_0 \to^n c$.
5. (Several arguments) If $k \ge 1$ and $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$ are distinct, then
   $$
   \begin{aligned}
   &(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^k M[N_1/x_1, \dots, N_k/x_k].
   \end{aligned}
   $$
   More generally, if $\sigma$ is a substitution and $\sigma'$ is the substitution whose value at $n_i$ is $N_i$ and whose value at any other $m$ is $\sigma(m)$, then
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^k \operatorname{sub}_{\sigma'}(M).
   \end{aligned}
   $$
6. (Four closed terms) $\mathsf{I}M \to_{\mathrm h} M$, $\mathsf{K}MN \to_{\mathrm h}^2 M$, $\mathsf{S}MNP \to_{\mathrm h}^3 MP(NP)$ and $\boldsymbol{\Omega} \to_{\mathrm h} \boldsymbol{\Omega}$.
:::

## 직관

함수에 인수를 주고 결과를 구할 때, 인수를 먼저 계산해 둘 수도 있고 계산하지 않은 채로 함수에 넘길 수도 있습니다. 머리 축약은 뒤의 방식입니다. 항 $HN_1 \cdots N_k$에서 머리 $H$가 함수이고 인수가 있으면 첫째 인수를 그대로 본체에 넣습니다. 인수 안에 줄일 곳이 있어도 건드리지 않습니다. 머리가 변수나 상수이면 더 할 일이 없고, 항 전체가 함수이면 인수를 받을 때까지 기다립니다.

이렇게 정하면 다음에 할 일이 많아야 하나입니다. 베타 축약에서는 어디를 줄일지 골라야 했지만 머리 축약에는 고를 것이 없습니다. (4)는 이 점만으로 나오는 것을 모은 것입니다. 한 항에서 출발한 두 축약은 한 길 위에 있고, 그 길은 끝에 닿거나 끝없이 이어지거나 둘 가운데 하나입니다. (4)를 아무 관계에 대해 적은 것은 고를 것이 없는 다른 축약에도 쓰기 위해서입니다.

(3)은 맨 앞의 레덱스가 대입을 해도, 뒤에 인수를 더 붙여도 여전히 맨 앞에 있다는 말입니다. 걸음의 수까지 같습니다. 그래서 $M$ 하나를 따로 줄여 본 결과를 $MN_1 \cdots N_k$ 안에서 그대로 쓸 수 있습니다.

책에 따라 $\lambda$ 아래에 있는 맨 앞의 레덱스까지 줄이는 관계를 머리 축약이라 하고, 여기서 정한 관계는 약한 머리 축약이나 이름 부름(call-by-name)이라 부릅니다. 이 강의에서 머리 축약은 언제나 $\lambda$ 아래를 줄이지 않는 이 관계입니다.

:::remark[(1)–(6)의 증명]
람다 항의 진술을 "항의 (2)", 이름 바꾸기와 동시 대입의 진술을 "대입의 (2)", [[composition-of-substitutions|대입의 합성 법칙]]의 진술을 "합성의 (6)"처럼 인용한다. 닫힘의 성질은 규칙에 대해 닫힌 가장 작은 부분집합의 번호로 인용한다.

**(1)** $\to_\beta$는 $B_\beta$를 포함하고 적용과 추상화에 맞으므로 위의 규칙들에 대해 닫혀 있다. 닫힘의 (3)에 의해 $\to_{\mathrm h}$는 $\to_\beta$에 포함된다. 닫힘의 (5)에 의해 $\to_{\mathrm h}$의 원소는 $B_\beta$의 원소 $((\lambda L)N, L[N])$이거나 $M \to_{\mathrm h} M'$인 $(MN, M'N)$이고, 닫힘의 (1)과 (2)에 의해 이것들은 모두 $\to_{\mathrm h}$의 원소이다. 어느 쪽이든 왼쪽 성분은 적용이므로 항의 (2)에 의해 원자 항과 추상화에서 나가는 걸음은 없고, 적용 $MN$에서 나가는 걸음은 (i)이거나 (ii)이다. (i)이면 $M$이 추상화이고 (ii)이면 $M$에서 나가는 걸음이 있으므로, 둘은 함께 성립하지 않는다.

**(2)** 오른쪽 꼴이면 $M \to_{\mathrm h} P$라는 것을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 (1)의 (i)이고, $k$에서 성립하면 (1)의 (ii)에 의해 $N_{k+1}$을 덧붙여도 성립한다. 거꾸로 이 꼴의 쌍 $(M, P)$ 전체의 집합은 $B_\beta$를 포함하고($k = 0$) 위의 규칙들에 대해 닫혀 있으므로($N$을 인수의 끝에 덧붙인다) 닫힘의 (3)에 의해 $\to_{\mathrm h}$를 포함한다.

이 꼴에서 $\lambda L$은 $M$의 머리이고 $N, N_1, \dots, N_k$는 $M$의 인수이다. 항의 (7)에 의해 머리와 인수는 $M$에서 하나로 정해지고 항의 (2)에 의해 $L$도 그러하므로 $P$는 많아야 하나이다. 이제 항의 (7)로 $M = HN_1 \cdots N_k$라 쓰자. $H$는 적용이 아니므로 원자 항이거나 추상화이다. 나가는 걸음이 있는 것은 정확히 $H$가 추상화이고 $k \ge 1$일 때이다. 따라서 나가는 걸음이 없는 것은 정확히 $H$가 원자 항이거나, $H$가 추상화이고 $k = 0$이어서 $M = H$가 추상화일 때이다.

**(3)** $n = 1$일 때를 보이면 나머지는 [[confluence-of-a-relation|합류하는 관계]]의 (5)에서 나온다. (2)의 꼴로 $M = (\lambda L)P_0P_1 \cdots P_l$, $M' = L[P_0]P_1 \cdots P_l$이라 하자. 대입의 등식과 대입의 (2)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(M) \\
&\quad = \bigl(\lambda \operatorname{sub}_{\sigma{\uparrow}}(L)\bigr) \operatorname{sub}_\sigma(P_0) \\
&\qquad\quad \operatorname{sub}_\sigma(P_1) \cdots \operatorname{sub}_\sigma(P_l)
\end{aligned}
$$
이고, (2)에 의해 이것은 한 걸음에
$$
\begin{aligned}
&\operatorname{sub}_{\sigma{\uparrow}}(L)[\operatorname{sub}_\sigma(P_0)] \\
&\quad \operatorname{sub}_\sigma(P_1) \cdots \operatorname{sub}_\sigma(P_l)
\end{aligned}
$$
로 간다. 합성의 (6)에 의해 앞부분은 $\operatorname{sub}_\sigma(L[P_0])$이므로 이 항은 $\operatorname{sub}_\sigma(M')$이다. 합성의 (1)에 의해 $\operatorname{ren}_\xi = \operatorname{sub}_{v \circ \xi}$이므로 이름 바꾸기의 경우도 나온다. $M[N]$과 $M[N/x]$는 $M$에 대입을 한 항이다. 인수를 덧붙이는 것은 (1)의 (ii)를 $k$번 쓴 것이다.

**(4)** **(i)** 두 열을 $a_0 = a, \dots, a_m = b$와 $c_0 = a, \dots, c_n = c$라 하자. $i \le m$이면 $a_i = c_i$라는 것이 $i$에 대한 귀납법으로 나온다. $a_i = c_i$이고 $i < m$이면 $a_i \to a_{i+1}$이고 $a_i \to c_{i+1}$이므로 $a_{i+1} = c_{i+1}$이다. 따라서 $c_m = b$이고 $c_m, \dots, c_n$은 $b$에서 $c$로 가는 길이 $n - m$인 열이다. 둘째 문장은 $m \le n$이거나 $n \le m$이라는 데서 나온다.

**(ii)** $n > m$이면 (i)에 의해 $b \to^{n-m} c$이고 $n - m \ge 1$이므로 $b$에서 나가는 걸음이 있다. $b$가 정규형이므로 그럴 수 없다. 따라서 $n \le m$이고, $b$와 $c$를 바꾸어 (i)을 쓰면 $c \to^{m-n} b$이다. $c$도 정규형이면 같은 까닭으로 $m \le n$이므로 $m = n$이고 $c \to^0 b$, 곧 $c = b$이다.

**(iii)** $a$가 정규형 $b$를 가지면 $a \to^m b$인 $m$이 있고, (ii)에 의해 $a \to^{m+1} c$인 $c$는 없다. $a$가 정규형을 갖지 않으면 $n$에 대한 귀납법으로 $a \to^n c$인 $c$가 있음을 보인다. $n = 0$이면 $c = a$이다. $a \to^n c$이면 $c$는 정규형이 아니므로 $c \to c'$인 $c'$이 있고 $a \to^{n+1} c'$이다.

**(iv)** 모든 $t$에서 $a_0 \to^m a_t$인 $m \ge t$가 있다는 것을 $t$에 대한 귀납법으로 보인다. $t = 0$이면 $m = 0$이다. $a_0 \to^m a_t$, $m \ge t$이고 $a_t \to^{m'} a_{t+1}$, $m' \ge 1$이면 합류하는 관계의 (1)에 의해 $a_0 \to^{m+m'} a_{t+1}$이고 $m + m' \ge t + 1$이다. $n$이 주어지면 $t = n$으로 두어 얻은 길이 $m \ge n$인 열의 앞쪽 $n$걸음을 잡는다.

**(5)** 둘째 식을 보이면 $\sigma = v$로 두어 첫째 식이 나온다. 모든 $\sigma$에 대한 주장으로 두고 $k = 1$에서 시작하는 귀납법을 쓴다. $x_1 = v_m$이라 하고 $k = 1$이면 $M' = M$, $k \ge 2$이면 $M' = \lambda x_2 \cdots x_k.M$이라 하자. 대입 $\tau$를 $\tau = \sigma[m := N_1]$로 둔다. $\lambda x_1.M' = \lambda(\operatorname{ren}_{\xi_m}(M'))$이므로 (1)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\lambda x_1.M')N_1 \\
&\quad \to_{\mathrm h} \operatorname{sub}_{\sigma{\uparrow}}(\operatorname{ren}_{\xi_m}(M'))[N_1] \\
&\quad = \operatorname{sub}_{N_1 \cdot \sigma}(\operatorname{ren}_{\xi_m}(M')) \\
&\quad = \operatorname{sub}_\tau(M')
\end{aligned}
$$
이다. 두 등식은 합성의 (7)과 이름 있는 추상화의 (1)이다. $k = 1$이면 $\tau = \sigma'$이므로 끝난다. $k \ge 2$이면 (3)에 의해 $N_2, \dots, N_k$를 덧붙여도 한 걸음이고, 귀납 가정에 의해 $\operatorname{sub}_\tau(\lambda x_2 \cdots x_k.M)N_2 \cdots N_k$는 $k - 1$걸음에 $\operatorname{sub}_{\tau'}(M)$으로 간다. 여기서 $\tau'$은 $i \ge 2$인 $n_i$에서 값이 $N_i$이고 나머지에서 $\tau$와 같은 대입이다. $n_1$은 $n_2, \dots, n_k$와 다르므로 $\tau'(n_1) = \tau(n_1) = N_1$이고, 따라서 $\tau' = \sigma'$이다.

**(6)** 어느 두 개도 같지 않은 변수 $x$, $y$, $z$를 잡으면 이름 있는 추상화의 (8)에 의해 $\mathsf{I} = \lambda x.x$, $\mathsf{K} = \lambda xy.x$, $\mathsf{S} = \lambda xyz.xz(yz)$이므로 앞의 셋은 (5)이다. $\boldsymbol{\Omega} = (\lambda(v_0v_0))(\lambda(v_0v_0))$은 (1)의 (i)에 의해 $(v_0v_0)[\lambda(v_0v_0)] = \boldsymbol{\Omega}$로 간다.
:::

## 예시와 반례

:::example[머리 축약의 길 하나]
$\mathsf{I}\mathsf{I}(\mathsf{I}v_0)$의 머리는 첫째 $\mathsf{I}$이고 인수는 $\mathsf{I}$와 $\mathsf{I}v_0$입니다. (6)과 (3)에 의해
$$
\begin{aligned}
\mathsf{I}\mathsf{I}(\mathsf{I}v_0) &\to_{\mathrm h} \mathsf{I}(\mathsf{I}v_0) \\
&\to_{\mathrm h} \mathsf{I}v_0 \to_{\mathrm h} v_0
\end{aligned}
$$
이고, 머리 축약으로는 이 길뿐입니다. 베타 축약은 처음부터 오른쪽을 줄여 $\mathsf{I}\mathsf{I}v_0$으로 갈 수도 있습니다.
:::

:::example[대입이 걸음을 새로 만드는 경우]
$v_0v_1$은 머리가 변수이므로 나가는 걸음이 없습니다. 그러나 $(v_0v_1)[\mathsf{I}] = \mathsf{I}v_0$은 $v_0$으로 갑니다. (3)은 있던 걸음이 남는다는 말이고, 없던 걸음이 생기지 않는다는 말은 아닙니다.
:::

:::counterexample[베타 정규형이 아닌데 머리 축약이 멈춘 항]
$v_0(\mathsf{I}v_0)$과 $\lambda(\mathsf{I}v_0)$에서는 머리 축약의 걸음이 나가지 않습니다. 앞의 것은 머리가 변수이고 뒤의 것은 추상화이기 때문입니다. 그러나 둘 다 베타 축약의 걸음이 있습니다. $\mathsf{I}v_0 \to_{\mathrm h} v_0$이어도 $v_0(\mathsf{I}v_0)$이 $v_0v_0$으로 머리 축약되지는 않으므로, 머리 축약은 적용의 오른쪽에 맞지 않습니다.
:::

:::counterexample[베타 축약에서 (4)의 (i)이 깨지는 항]
$\boldsymbol{\Omega} \to_\beta \boldsymbol{\Omega}$이므로 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 한 걸음에 자기 자신으로 가고, 두 걸음에 $\mathsf{I}$로도 갑니다. $\to_\beta$에서 (4)의 (i)이 성립한다면 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$가 한 걸음에 $\mathsf{I}$로 가야 하지만, $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 레덱스가 아니어서 한 걸음에 가는 항은 모두 적용입니다.
:::

## 확인 질문

:::check[$(\lambda\lambda v_1)(\mathsf{I}v_0)\boldsymbol{\Omega}$는 머리 축약 몇 걸음 만에 멈추는가?]
세 걸음입니다. $\lambda\lambda v_1 = \mathsf{K}$이므로 (6)에 의해 두 걸음에 $\mathsf{I}v_0$이 되고, 한 걸음 더 가면 $v_0$입니다. 인수 $\boldsymbol{\Omega}$는 줄여지지 않은 채 버려집니다.
:::

:::check[$M \to_{\mathrm h}^2 M$이면 $M$에서 시작하는 머리 축약은 멈출 수 있는가?]
멈출 수 없습니다. 모든 $t$에서 $a_t = M$인 열에 (4)의 (iv)를 쓰면 모든 $n$에서 길이 $n$인 열이 있고, (iii)에 의해 $M$은 $\to_{\mathrm h}$에 대한 정규형을 갖지 않습니다.
:::
