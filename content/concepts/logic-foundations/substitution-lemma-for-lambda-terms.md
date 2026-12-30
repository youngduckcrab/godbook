---
title: 람다 항의 대입 보조정리
title_en: Substitution Lemma for Lambda Terms
aliases: [람다 계산의 대입 보조정리, 이름 있는 대입의 규칙, 묶인 변수의 이름 바꾸기, 변수의 붙잡힘, substitution lemma of the lambda calculus, capture-avoiding substitution, renaming of bound variables]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 이름 있는 추상화 안에 항을 넣을 때, 묶인 변수가 넣는 항에 자유롭게 나오지 않으면 대입이 추상화 안으로 그대로 들어가고, 그렇지 않으면 묶인 변수의 이름을 먼저 바꾸면 된다. 두 변수에 차례로 넣는 순서를 바꾸는 등식 M[N/x][L/y] = M[L/y][N[L/y]/x] 를 그 조건과 함께 증명하고, 차례로 넣기와 한꺼번에 넣기가 같을 조건을 준다.
requires: [named-abstraction, free-variables-of-a-lambda-term, composition-of-substitutions, renaming-and-simultaneous-substitution, lambda-term]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "2.3절 Substitution, 붙잡힘의 예와 대입의 정의, 그 뒤의 설명, p.15–16"
    checked: original
    note: "출처는 이름 있는 항에서 대입을 여섯 경우로 정의한다. 묶는 변수가 넣는 항에 자유롭게 나오면 새 변수로 이름을 바꾸며, 새 변수의 선택 때문에 알파 동치까지만 정해진다고 설명한다. 이 항목에서는 대입이 이미 정해져 있고 그 경우들을 (1)–(4)로 증명한다. 예시 '이름을 바꾸고 넣기' 는 출처가 붙잡힘을 설명하는 (λx.yx)[λz.xz/y] (p.16)와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Substitution 절의 정의와 정리들, content/lambda-calculus/syntax/substitution.tex:21–177; α-Conversion 절, content/lambda-calculus/syntax/alpha.tex:225–280"
    checked: original
    note: "출처의 대입은 묶는 변수가 넣는 항에 자유롭게 나오지 않을 때만 정의되는 부분 연산이고, 알파 동치인 항으로 바꾸면 언제나 정의된다는 것을 alpha.tex 의 정리로 적는다. 대입한 항의 자유 변수를 계산하는 두 정리(63–66행, 95–98행)가 (7)에 해당하고, y 가 M 에 자유롭게 나오지 않으면 M[y/x][x/y] = M 이라는 정리(147–150행)는 (5)에서 N 이 x 인 경우이다. 증명의 일부는 연습문제로 둔다. 반례 '붙잡힘' 은 출처의 (λy.x)[y/x] (42–51행)와 이름만 다르다."
  - ref: plfa
    loc: "Substitution 장, Introduction 절의 대입 보조정리, src/plfa/part2/Substitution.lagda.md:11–37; 정리 substitution, 974"
    checked: original
    note: "출처는 이름을 쓴 꼴 M[x:=N][y:=L] = M[y:=L][x:=N[y:=L]] 를 변수에 대한 조건을 적지 않고 먼저 든 다음, 드브라윈 항에서 그에 해당하는 등식을 증명한다. (6)은 이름을 쓴 꼴을 대입의 합성으로 증명한 것이고, x 와 y 가 다르고 x 가 L 에 자유롭게 나오지 않는다는 조건을 붙였다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$x$, $y$, $z$는 변수이고 $\lambda x.M$, $M[N/x]$, 서로 다른 변수에 한꺼번에 넣기 $M[N_1/x_1, \dots, N_k/x_k]$, $\sigma[n := N]$은 [[named-abstraction|이름 있는 추상화]]의 것이다. $\operatorname{FV}$와 표기 $x \in \operatorname{FV}(M)$은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이고, $\operatorname{sub}_\sigma$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이다. $M$, $N$, $L$, $P$는 [[lambda-term|람다 항]]이다. 다음이 성립한다.

1. (변수, 상수, 적용) $x[N/x] = N$이고, $y$가 $x$와 다르면 $y[N/x] = y$이다. $\mathsf{c}_n[N/x] = \mathsf{c}_n$이고 $(MP)[N/x] = M[N/x]\, P[N/x]$이다.
2. (추상화 안으로 들어가기) $x$와 $y$가 다르고 $x \notin \operatorname{FV}(N)$이면
   $$(\lambda x.M)[N/y] = \lambda x.(M[N/y])$$
   이다. 더 일반적으로, $x = v_n$이고 $\sigma$가 대입이며 $m \in \operatorname{FV}(M)$, $m \ne n$인 모든 $m$에서 $x \notin \operatorname{FV}(\sigma(m))$이면
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x.M) \\
   &\quad = \lambda x.\bigl(\operatorname{sub}_{\sigma[n := x]}(M)\bigr)
   \end{aligned}
   $$
   이다.
3. (없는 변수에 넣기) $x \notin \operatorname{FV}(M)$이면 $M[N/x] = M$이다. 특히 $(\lambda x.M)[N/x] = \lambda x.M$이다. 또 $M[x/x] = M$이다.
4. (묶인 변수의 이름 바꾸기) $y \notin \operatorname{FV}(\lambda x.M)$이면
   $$\lambda x.M = \lambda y.(M[y/x])$$
   이다. 따라서 $z \notin \operatorname{FV}(\lambda x.M) \cup \operatorname{FV}(N)$이고 $z$와 $y$가 다르면
   $$
   \begin{aligned}
   &(\lambda x.M)[N/y] \\
   &\quad = \lambda z.(M[z/x][N/y])
   \end{aligned}
   $$
   이다.
5. $y \notin \operatorname{FV}(M)$이면 $M[y/x][N/y] = M[N/x]$이다.
6. (대입 보조정리) $x$와 $y$가 다르고 $x \notin \operatorname{FV}(L)$이면
   $$
   \begin{aligned}
   &M[N/x][L/y] \\
   &\quad = M[L/y]\bigl[N[L/y]/x\bigr]
   \end{aligned}
   $$
   이다.
7. (자유 변수) $x \in \operatorname{FV}(M)$이면 $\operatorname{FV}(M[N/x]) = (\operatorname{FV}(M) - \{x\}) \cup \operatorname{FV}(N)$이고, $x \notin \operatorname{FV}(M)$이면 $\operatorname{FV}(M[N/x]) = \operatorname{FV}(M)$이다.
8. (차례로 넣기와 한꺼번에 넣기) $x_1, \dots, x_k$가 서로 다르고 $i < j$일 때마다 $x_j \notin \operatorname{FV}(N_i)$이면
   $$
   \begin{aligned}
   &M[N_1/x_1][N_2/x_2] \cdots [N_k/x_k] \\
   &\quad = M[N_1/x_1, \dots, N_k/x_k]
   \end{aligned}
   $$
   이다. 특히 $N_1, \dots, N_k$가 모두 닫힌 항이면 이 등식이 성립하고, 넣는 순서를 바꾸어도 결과가 같다.
:::

:::english
$x$, $y$, $z$ are variables, and $\lambda x.M$, $M[N/x]$, the simultaneous form $M[N_1/x_1, \dots, N_k/x_k]$ for pairwise different variables, and $\sigma[n := N]$ are as in "named abstraction". $\operatorname{FV}$ and the notation $x \in \operatorname{FV}(M)$ are as in "free variables of a lambda term", and $\operatorname{sub}_\sigma$ is as in "renaming and simultaneous substitution". $M$, $N$, $L$, $P$ are lambda terms. The following hold.

1. (Variables, constants, applications) $x[N/x] = N$, and $y[N/x] = y$ if $y$ is different from $x$. $\mathsf{c}_n[N/x] = \mathsf{c}_n$ and $(MP)[N/x] = M[N/x]\, P[N/x]$.
2. (Going under an abstraction) If $x$ and $y$ are different and $x \notin \operatorname{FV}(N)$, then
   $$(\lambda x.M)[N/y] = \lambda x.(M[N/y]).$$
   More generally, if $x = v_n$, $\sigma$ is a substitution, and $x \notin \operatorname{FV}(\sigma(m))$ for all $m \in \operatorname{FV}(M)$ with $m \ne n$, then
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x.M) \\
   &\quad = \lambda x.\bigl(\operatorname{sub}_{\sigma[n := x]}(M)\bigr).
   \end{aligned}
   $$
3. (Substituting for an absent variable) If $x \notin \operatorname{FV}(M)$, then $M[N/x] = M$. In particular $(\lambda x.M)[N/x] = \lambda x.M$. Moreover $M[x/x] = M$.
4. (Renaming the bound variable) If $y \notin \operatorname{FV}(\lambda x.M)$, then
   $$\lambda x.M = \lambda y.(M[y/x]).$$
   Hence, if $z \notin \operatorname{FV}(\lambda x.M) \cup \operatorname{FV}(N)$ and $z$ is different from $y$, then
   $$
   \begin{aligned}
   &(\lambda x.M)[N/y] \\
   &\quad = \lambda z.(M[z/x][N/y]).
   \end{aligned}
   $$
5. If $y \notin \operatorname{FV}(M)$, then $M[y/x][N/y] = M[N/x]$.
6. (Substitution lemma) If $x$ and $y$ are different and $x \notin \operatorname{FV}(L)$, then
   $$
   \begin{aligned}
   &M[N/x][L/y] \\
   &\quad = M[L/y]\bigl[N[L/y]/x\bigr].
   \end{aligned}
   $$
7. (Free variables) If $x \in \operatorname{FV}(M)$, then $\operatorname{FV}(M[N/x]) = (\operatorname{FV}(M) - \{x\}) \cup \operatorname{FV}(N)$; if $x \notin \operatorname{FV}(M)$, then $\operatorname{FV}(M[N/x]) = \operatorname{FV}(M)$.
8. (One after another and all at once) If $x_1, \dots, x_k$ are pairwise different and $x_j \notin \operatorname{FV}(N_i)$ whenever $i < j$, then
   $$
   \begin{aligned}
   &M[N_1/x_1][N_2/x_2] \cdots [N_k/x_k] \\
   &\quad = M[N_1/x_1, \dots, N_k/x_k].
   \end{aligned}
   $$
   In particular this holds if $N_1, \dots, N_k$ are all closed terms, and then the order of substitution does not matter.
:::

## 직관

책에서 대입은 보통 이름 있는 항 위에 경우를 나누어 정의합니다. 변수이면 바꾸고, 적용이면 양쪽에 하고, 추상화 $\lambda x.M$이면 안으로 들어가되 넣는 항에 $x$가 자유롭게 나오면 묶인 변수의 이름을 먼저 바꿉니다. 여기서는 대입이 드브라윈 지표로 이미 정해져 있으므로 그 규칙들이 정리가 됩니다. (1)–(4)가 그 경우들입니다.

(2)의 조건은 붙잡힘을 막습니다. $\lambda x.y$는 인수와 상관없이 $y$를 주는 함수입니다. $y$ 자리에 $x$를 넣으면 "인수와 상관없이 바깥의 $x$를 주는 함수"가 되어야 하는데, 글자만 바꾸면 $\lambda x.x$, 곧 인수를 돌려주는 함수가 됩니다. 넣은 $x$가 안쪽 $\lambda x$에 붙잡힌 것입니다. (4)대로 묶인 변수를 $z$로 바꾸고 넣으면 $\lambda z.x$가 되어 뜻이 맞습니다.

(6)은 넣는 순서를 바꾸는 법입니다. $x$ 자리에 $N$을 넣은 뒤 $y$ 자리에 $L$을 넣으면, $N$ 안에 있던 $y$도 $L$로 바뀝니다. 그래서 $y$에 먼저 넣으려면 $N$ 대신 $N[L/y]$를 넣어야 합니다. $L$ 안에 $x$가 있으면 나중에 $x$에 넣을 때 그것까지 바뀌므로 조건이 필요합니다.

## 증명

:::idea
등식마다 양변을 $\operatorname{sub}_\rho(M)$이나 $\lambda(\operatorname{sub}_\rho(M))$ 꼴로 만듭니다. 그러면 확인할 것은 $\operatorname{FV}(M)$의 번호마다 두 $\rho$의 값이 같다는 것뿐입니다. 항에 대한 귀납은 이미 대입의 합성에서 끝났습니다.
:::

:::hint
$\lambda x.M = \lambda(\operatorname{ren}_{\xi_n}(M))$이고 $\operatorname{ren}_{\xi_n}$은 $n$을 $0$으로, 나머지 $m$을 $m + 1$로 보냅니다. (2)의 양변에서 $\lambda$를 벗긴 뒤 $M$에 어떤 대입을 한 것인지 쓰세요.
:::

:::hint
$x \notin \operatorname{FV}(Q)$이면 $\operatorname{ren}_{\xi_n}(Q) = \operatorname{ren}_{\mathsf{s}}(Q)$입니다. $Q$의 자유 변수에서 두 이름 바꾸기의 값이 같기 때문입니다.
:::

:::hint
(6)은 번호를 $x$의 것, $y$의 것, 나머지로 나누어 양변의 값을 계산합니다.
:::

:::proof
$x = v_n$, $y = v_p$라 하고, [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (1)"처럼, 람다 항의 자유 변수의 진술을 "자유 변수의 (2)"처럼 인용한다. 자유 변수의 (2)는 두 대입의 값이 $\operatorname{FV}(M)$ 위에서 같으면 $M$에 한 결과가 같다는 것이다. $\xi_n$은 이름 있는 추상화의 이름 바꾸기이다.

**(1)** 대입 $v[n := N]$의 값과 $\operatorname{sub}$의 등식이다.

**(3)** $x \notin \operatorname{FV}(M)$이면 $\operatorname{FV}(M)$ 위에서 $v[n := N]$과 $v$의 값이 같으므로 자유 변수의 (2)에 의해 $M[N/x] = M$이다. 이름 있는 추상화의 (2)에 의해 $x \notin \operatorname{FV}(\lambda x.M)$이다. $v[n := v_n] = v$이므로 $M[x/x] = M$이다.

**(2)** 일반적인 등식을 먼저 보인다. 합성의 (3)과 (4)에 의해
$$
\begin{gathered}
\operatorname{sub}_\sigma(\lambda x.M) = \lambda(\operatorname{sub}_\rho(M)), \\
\rho = \sigma{\uparrow} \circ \xi_n, \\
\lambda x.\bigl(\operatorname{sub}_{\sigma[n := x]}(M)\bigr) = \lambda(\operatorname{sub}_{\rho'}(M)), \\
\rho' = \operatorname{ren}_{\xi_n} \circ \sigma[n := x]
\end{gathered}
$$
이다. $\rho(n) = \sigma{\uparrow}(0) = v_0$이고 $\rho'(n) = \operatorname{ren}_{\xi_n}(v_n) = v_0$이다. $m \in \operatorname{FV}(M)$이고 $m \ne n$이면 $\rho(m) = \sigma{\uparrow}(m + 1) = \operatorname{ren}_{\mathsf{s}}(\sigma(m))$이고 $\rho'(m) = \operatorname{ren}_{\xi_n}(\sigma(m))$이다. 가정에 의해 $n \notin \operatorname{FV}(\sigma(m))$이고 $n$이 아닌 수에서 $\xi_n$과 $\mathsf{s}$의 값이 같으므로, 자유 변수의 (2)에 의해 둘은 같다. 따라서 $\operatorname{FV}(M)$ 위에서 $\rho$와 $\rho'$의 값이 같고 $\operatorname{sub}_\rho(M) = \operatorname{sub}_{\rho'}(M)$이다.

첫째 등식은 $\sigma = v[p := N]$으로 둔 것이다. $m \ne n$이면 $\sigma(m)$은 $N$이거나 $v_m$이므로 어느 것에도 $x$가 자유롭게 나오지 않는다. $n \ne p$이므로 $\sigma(n) = v_n$이고 $\sigma[n := x] = \sigma$이다.

**(4)** $\lambda x.M = \lambda(\operatorname{ren}_{\xi_n}(M))$이고, 합성의 (4)에 의해 $\lambda y.(M[y/x]) = \lambda(\operatorname{sub}_\rho(M))$, $\rho = \operatorname{ren}_{\xi_p} \circ v[n := v_p]$이다. $\rho(n) = v_{\xi_p(p)} = v_0 = v_{\xi_n(n)}$이다. $m \in \operatorname{FV}(M)$이고 $m \ne n$이면 $m \in \operatorname{FV}(\lambda x.M)$이므로 $m \ne p$이고 $\rho(m) = v_{\xi_p(m)} = v_{m+1} = v_{\xi_n(m)}$이다. 합성의 (1)과 자유 변수의 (2)에 의해 $\operatorname{sub}_\rho(M) = \operatorname{ren}_{\xi_n}(M)$이다. 둘째 등식은 첫째 등식을 $z$에 쓴 $\lambda x.M = \lambda z.(M[z/x])$에 (2)를 쓴 것이다.

**(5)** 합성의 (5)에 의해 왼쪽은 $n$에서 $v_p[N/y] = N$, $m \ne n$에서 $v_m[N/y]$인 대입을 $M$에 한 것이다. $m \in \operatorname{FV}(M)$이면 $m \ne p$이므로 $v_m[N/y] = v_m$이다. 따라서 $\operatorname{FV}(M)$ 위에서 $v[n := N]$과 값이 같다.

**(6)** 합성의 (5)에 의해 양변은 $M$에 대입을 한 번 한 것이다. 왼쪽 대입의 값은 $m$에서 $(v[n := N](m))[L/y]$이고 오른쪽 대입의 값은 $m$에서 $(v[p := L](m))[N[L/y]/x]$이다.
- $m = n$. 왼쪽은 $N[L/y]$이다. $n \ne p$이므로 오른쪽은 $x[N[L/y]/x] = N[L/y]$이다.
- $m = p$. $p \ne n$이므로 왼쪽은 $y[L/y] = L$이다. 오른쪽은 $L[N[L/y]/x]$이고 $x \notin \operatorname{FV}(L)$이므로 (3)에 의해 $L$이다.
- 그 밖의 $m$. 양쪽 모두 $v_m$이다.

**(7)** 자유 변수의 (3)에 의해 $\operatorname{FV}(M[N/x])$는 $\operatorname{FV}(M)$의 원소 $m$마다 $m = n$이면 $\operatorname{FV}(N)$, $m \ne n$이면 $\{m\}$을 모두 합한 것이다.

**(8)** $x_i = v_{n_i}$라 하고 $k$에 대한 귀납법을 쓴다. $k = 1$이면 두 변은 같은 것이다. $k$개까지 성립하면 $k + 1$개일 때 왼쪽은 합성의 (5)에 의해 $M$에 다음 대입을 한 것이다. $i \le k$이면 $n_i$에서의 값은 $N_i[N_{k+1}/x_{k+1}]$이고, 이것은 $x_{k+1} \notin \operatorname{FV}(N_i)$이므로 (3)에 의해 $N_i$이다. $n_{k+1}$에서의 값은 $x_{k+1}[N_{k+1}/x_{k+1}] = N_{k+1}$이고 나머지 $m$에서는 $v_m$이다. 이것이 오른쪽의 대입이다. 닫힌 항이면 조건이 어떤 순서에서도 성립하고, 오른쪽 대입은 쌍 $(x_i, N_i)$를 늘어놓는 순서와 관계없다.
:::

## 예시와 반례

:::example[이름을 바꾸고 넣기]
$x$, $y$, $z$가 어느 두 개도 같지 않은 변수일 때 $(\lambda x.yx)[xz/y]$를 계산합니다. 넣는 항 $xz$에 $x$가 자유롭게 나오므로 (2)를 바로 쓸 수 없습니다. $x$, $y$, $z$와 다른 변수 $w$를 잡으면 (4)에 의해 $\lambda w.((yx)[w/x][xz/y]) = \lambda w.(xzw)$입니다. 그대로 넣은 $\lambda x.(xzx)$와는 다른 항입니다.
:::

:::example[대입 보조정리를 양쪽으로 계산하기]
$M = xy$, $N = yy$, $L = z$이고 변수들은 서로 다르다고 합시다. 왼쪽은 $M[N/x] = (yy)y$이고 여기에 $z$를 넣어 $(zz)z$입니다. 오른쪽은 $M[L/y] = xz$, $N[L/y] = zz$이므로 $(xz)[zz/x] = (zz)z$로 같습니다.
:::

:::counterexample[붙잡힘]
$x$와 $y$가 다를 때 $(\lambda x.y)[x/y]$는 $\lambda x.x$가 아닙니다. $x \in \operatorname{FV}(x)$이므로 (2)의 조건이 성립하지 않습니다. $z$가 $x$, $y$와 다르면 (4)에 의해 $(\lambda x.y)[x/y] = \lambda z.x$입니다. $x = v_0$, $y = v_1$이면 앞의 것은 $\lambda v_0$, 바른 것은 $\lambda v_1$입니다.
:::

:::counterexample[대입 보조정리의 조건을 빼면]
$x \notin \operatorname{FV}(L)$이라는 조건이 없으면 (6)은 거짓일 수 있습니다. $x$와 $y$가 다르고 $M = y$, $L = x$, $N = \mathsf{I} = \lambda x.x$이면 왼쪽은 $y[\mathsf{I}/x][x/y] = x$이고 오른쪽은 $y[x/y][\mathsf{I}/x] = x[\mathsf{I}/x] = \mathsf{I}$입니다. $x$와 $y$가 같은 때도 거짓일 수 있습니다. $M = x$, $N = \mathsf{I}$, $L = \mathsf{K}$이고 $y = x$이면 왼쪽은 $\mathsf{I}[\mathsf{K}/x] = \mathsf{I}$이고 오른쪽은 $\mathsf{K}[\mathsf{I}/x] = \mathsf{K}$입니다.
:::

:::counterexample[차례로 넣기와 한꺼번에 넣기가 다른 경우]
$M = xy$, $N_1 = y$, $N_2 = x$이고 $x$와 $y$가 다르다고 합시다. 한꺼번에 넣은 $M[y/x, x/y]$는 $yx$입니다. 차례로 넣으면 $M[y/x] = yy$이고 $(yy)[x/y] = xx$입니다. 둘째 변수 $y$가 $N_1$에 자유롭게 나와서 (8)의 조건이 성립하지 않습니다.
:::

## 확인 질문

:::check[$y \in \operatorname{FV}(M)$일 때 (5)의 $M[y/x][N/y] = M[N/x]$는 깨질 수 있는가?]
깨질 수 있습니다. $x$와 $y$가 다르고 $M = xy$이면 왼쪽은 $(yy)[N/y] = NN$이고 오른쪽은 $Ny$입니다. $N = \mathsf{I}$이면 두 항은 다릅니다.
:::

:::check[$(\lambda x.M)[N/x]$를 (4)로 이름을 바꾸어 계산해도 $\lambda x.M$이 되는가?]
됩니다. $z \notin \operatorname{FV}(\lambda x.M) \cup \operatorname{FV}(N)$이고 $z$가 $x$와 다르면 (4)에서 $y$를 $x$로 둔 식이 $\lambda z.(M[z/x][N/x])$입니다. $M[z/x]$에는 $x$가 자유롭게 나오지 않으므로 (3)에 의해 $\lambda z.(M[z/x])$이고, (4)에 의해 이것은 $\lambda x.M$입니다.
:::
