---
title: 이름 있는 추상화
title_en: Named Abstraction
aliases: [변수를 묶는 추상화, 변수에 대한 대입, 람다 x 점 M, 항등 결합자, 결합자 K, 결합자 S, named abstraction, substitution for a variable, abstraction over a variable, combinator K, combinator S]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 변수 x 와 항 M 에서, x 가 나오는 자리를 새 λ 에 묶고 나머지 변수의 번호를 하나 올려 만든 추상화를 λx.M 으로 쓴다. 번호를 내리지 않고 x 자리에만 항을 넣는 대입도 정한다. 모든 추상화가 새 변수 x 로 λx.M 의 꼴이 되고 그 M 이 하나뿐임을 보여, 드브라윈 지표로 정한 항을 이름을 써서 다룰 수 있게 한다.
requires: [free-variables-of-a-lambda-term, composition-of-substitutions, renaming-and-simultaneous-substitution, lambda-term, strong-induction, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "The De Bruijn Index 절, 이름 있는 항을 드브라윈 항으로 옮기는 F_Γ 와 거꾸로 옮기는 G_Γ, content/lambda-calculus/syntax/de-bruijn.tex:40–80; Terms as α-Equivalence Classes 절, content/lambda-calculus/syntax/term-revisited.tex:29–38"
    checked: original
    note: "출처는 변수의 목록 Γ 를 들고 항 전체를 옮기는 두 함수를 정하고, 묶는 변수 하나를 바꾼 두 항이 같은 드브라윈 항으로 옮겨진다는 것을 증명 없이 적는다. 이 항목은 목록을 쓰지 않고 λx.M 을 드브라윈 항 사이의 연산으로 정하며, (4)의 P[x] 가 G_Γ 의 추상화 경우에서 새 변수를 고르는 것에 해당한다. 둘째로 적은 절은 λx.N 을 알파 동치류 사이의 연산으로 정한다."
  - ref: selinger-lambda-calculus
    loc: "2.1절 Convention(괄호와 여러 겹 추상화), p.12–13; 2.4절 Convention(알파 동치인 항을 같은 것으로 보는 약속), p.17"
    checked: original
    note: "출처는 이름 있는 항을 기호열로 정하고 2.4절부터 알파 동치인 항을 같다고 본다. 이 항목의 λx.M 은 처음부터 드브라윈 항이므로 그 약속이 필요 없다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, [[lambda-term|람다 항]], 순수한 항은 람다 항 항목의 것이고, $\operatorname{ren}$, $\operatorname{sub}$, $v$, $N \cdot \sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이며, $\operatorname{FV}$, 닫힌 항, 위로 유계는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이다. 차집합 $A - B$는 [[set-operations|집합 연산]]의 것이다. 글자 $x$, $y$, $z$, $w$와 첨자를 붙인 $x_1, x_2, \dots$는 변수를 나타낸다. "$x$와 $y$가 다르다"는 $x = v_n$, $y = v_m$, $n \ne m$이라는 뜻이다.

**이름 있는 추상화.** 수 $n$에 대하여 이름 바꾸기 $\xi_n$을 $\xi_n(n) = 0$, $m \ne n$이면 $\xi_n(m) = m + 1$로 정한다. $x = v_n$과 항 $M$에 대하여
$$\lambda x.M = \lambda\bigl(\operatorname{ren}_{\xi_n}(M)\bigr)$$
으로 쓰고 $M$에서 $x$를 추상화한 항이라 한다. 점이 있는 $\lambda x.M$은 항의 이름을 짓는 표기이고, $x$는 결과의 기호열에 나오는 부분이 아니다. $\lambda x.$ 뒤는 될 수 있는 대로 오른쪽 끝까지 이어진다. 곧 $\lambda x.MN$은 $\lambda x.(MN)$이다. $k \ge 1$이고 $x_1, \dots, x_k$가 서로 다르면
$$\lambda x_1 \cdots x_k.M = \lambda x_1.(\cdots(\lambda x_k.M)\cdots)$$
로 줄여 쓴다.

**변수 자리에 넣기.** 대입 $\sigma$, 수 $n$, 항 $N$에 대하여 $\sigma[n := N]$은 $n$에서 값이 $N$이고 $m \ne n$에서 값이 $\sigma(m)$인 대입이다. $x = v_n$이면
$$M[N/x] = \operatorname{sub}_{v[n := N]}(M)$$
으로 쓴다. 서로 다른 변수 $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$와 항 $N_1, \dots, N_k$에 대하여
$$M[N_1/x_1, \dots, N_k/x_k]$$
는 $n_i$에서 값이 $N_i$이고 나머지 $m$에서 값이 $v_m$인 대입을 $M$에 한 것이다.

$M[N]$과 $M[N/x]$는 다르다. $M[N]$은 $0$번 변수에 $N$을 넣으면서 나머지 번호를 하나씩 내리고, $M[N/x]$는 $x$ 자리에 $N$을 넣고 나머지 번호를 그대로 둔다.

다음이 성립한다. $x = v_n$이다.

1. (추상화의 본체에 넣기) $\operatorname{ren}_{\xi_n}(M)[N] = M[N/x]$이다. 곧 $\lambda x.M = \lambda P$이면 $P[N] = M[N/x]$이다. 또 모든 대입 $\sigma$에서
   $$
   \begin{aligned}
   &\operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\xi_n}(M)) \\
   &\quad = \operatorname{sub}_{\sigma[n := N]}(M)
   \end{aligned}
   $$
   이다.
2. $\operatorname{FV}(\lambda x.M) = \operatorname{FV}(M) - \{x\}$이다. 특히 $\lambda x_1 \cdots x_k.M$이 닫힌 항인 것은 정확히 $M$의 자유 변수가 모두 $x_1, \dots, x_k$ 가운데 있을 때이다.
3. $\lambda x.M = \lambda x.M'$이면 $M = M'$이다.
4. (추상화에 이름 붙이기) $x \notin \operatorname{FV}(\lambda P)$이면 $\lambda P = \lambda x.(P[x])$이고, $\lambda P = \lambda x.M$인 항 $M$은 $P[x]$ 하나뿐이다.
5. (새 변수) $E$가 위로 유계인 수의 집합이면, 모든 추상화는 $n \notin E$인 변수 $x = v_n$과 항 $M$으로 $\lambda x.M$의 꼴로 쓰인다.
6. (이름을 쓰는 귀납) $E$가 위로 유계인 수의 집합이고 $T \subseteq \Lambda$가 다음을 만족하면 $T = \Lambda$이다. $T$는 변수와 상수를 모두 원소로 갖고, $M, N \in T$이면 $MN \in T$이며, $n \notin E$이고 $M \in T$이면 $\lambda v_n.M \in T$이다.
7. $|\lambda x.M| = 1 + |M|$이고, 변수 $y$에서 $|M[y/x]| = |M|$이다. $\lambda x.M$이 순수한 항인 것은 정확히 $M$이 순수한 항일 때이고, $M$, $N$이 순수한 항이면 $M[N/x]$도 순수한 항이다.
8. (세 닫힌 항)
   $$
   \begin{gathered}
   \mathsf{I} = \lambda v_0, \quad \mathsf{K} = \lambda\lambda v_1, \\
   \mathsf{S} = \lambda\lambda\lambda\bigl(v_2 v_0 (v_1 v_0)\bigr)
   \end{gathered}
   $$
   으로 둔다. 어느 두 개도 같지 않은 변수 $x$, $y$, $z$를 어떻게 골라도
   $$
   \begin{gathered}
   \mathsf{I} = \lambda x.x, \quad \mathsf{K} = \lambda xy.x, \\
   \mathsf{S} = \lambda xyz.xz(yz)
   \end{gathered}
   $$
   이다. 셋 모두 닫힌 순수한 항이다.
:::

:::english
Numbers, variables $v_n$, lambda terms and pure terms are as in "lambda term"; $\operatorname{ren}$, $\operatorname{sub}$, $v$, $N \cdot \sigma$, $M[N]$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$, closed terms and "bounded above" are as in "free variables of a lambda term". The difference $A - B$ of sets is as in "set operations". The letters $x$, $y$, $z$, $w$ and the indexed letters $x_1, x_2, \dots$ denote variables. "$x$ and $y$ are different" means that $x = v_n$, $y = v_m$ and $n \ne m$.

**Named abstraction.** For a number $n$ let $\xi_n$ be the renaming with $\xi_n(n) = 0$ and $\xi_n(m) = m + 1$ for $m \ne n$. For $x = v_n$ and a term $M$ write
$$\lambda x.M = \lambda\bigl(\operatorname{ren}_{\xi_n}(M)\bigr)$$
and call it the abstraction of $x$ in $M$. The expression $\lambda x.M$ with a dot is a way of naming a term; $x$ is not a part of the resulting string. What follows $\lambda x.$ extends as far to the right as possible, so $\lambda x.MN$ is $\lambda x.(MN)$. If $k \ge 1$ and $x_1, \dots, x_k$ are pairwise different, write
$$\lambda x_1 \cdots x_k.M = \lambda x_1.(\cdots(\lambda x_k.M)\cdots).$$

**Putting a term for a variable.** For a substitution $\sigma$, a number $n$ and a term $N$, $\sigma[n := N]$ is the substitution whose value at $n$ is $N$ and whose value at $m \ne n$ is $\sigma(m)$. If $x = v_n$, write
$$M[N/x] = \operatorname{sub}_{v[n := N]}(M).$$
For pairwise different variables $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$ and terms $N_1, \dots, N_k$,
$$M[N_1/x_1, \dots, N_k/x_k]$$
is the result of applying to $M$ the substitution whose value at $n_i$ is $N_i$ and whose value at every other $m$ is $v_m$.

$M[N]$ and $M[N/x]$ are different. $M[N]$ puts $N$ for variable number $0$ and lowers the other numbers by one, while $M[N/x]$ puts $N$ for $x$ and leaves the other numbers as they are.

The following hold, where $x = v_n$.

1. (Substituting into the body) $\operatorname{ren}_{\xi_n}(M)[N] = M[N/x]$; that is, if $\lambda x.M = \lambda P$, then $P[N] = M[N/x]$. Moreover, for every substitution $\sigma$,
   $$
   \begin{aligned}
   &\operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\xi_n}(M)) \\
   &\quad = \operatorname{sub}_{\sigma[n := N]}(M).
   \end{aligned}
   $$
2. $\operatorname{FV}(\lambda x.M) = \operatorname{FV}(M) - \{x\}$. In particular $\lambda x_1 \cdots x_k.M$ is closed exactly when all free variables of $M$ are among $x_1, \dots, x_k$.
3. If $\lambda x.M = \lambda x.M'$, then $M = M'$.
4. (Naming an abstraction) If $x \notin \operatorname{FV}(\lambda P)$, then $\lambda P = \lambda x.(P[x])$, and $P[x]$ is the only term $M$ with $\lambda P = \lambda x.M$.
5. (New variables) If $E$ is a set of numbers that is bounded above, every abstraction can be written as $\lambda x.M$ with a variable $x = v_n$, $n \notin E$, and a term $M$.
6. (Induction with names) Let $E$ be a set of numbers that is bounded above, and let $T \subseteq \Lambda$ satisfy: $T$ contains all variables and constants; if $M, N \in T$, then $MN \in T$; if $n \notin E$ and $M \in T$, then $\lambda v_n.M \in T$. Then $T = \Lambda$.
7. $|\lambda x.M| = 1 + |M|$, and $|M[y/x]| = |M|$ for a variable $y$. $\lambda x.M$ is a pure term exactly when $M$ is, and if $M$, $N$ are pure terms, so is $M[N/x]$.
8. (Three closed terms) Put
   $$
   \begin{gathered}
   \mathsf{I} = \lambda v_0, \quad \mathsf{K} = \lambda\lambda v_1, \\
   \mathsf{S} = \lambda\lambda\lambda\bigl(v_2 v_0 (v_1 v_0)\bigr).
   \end{gathered}
   $$
   For every choice of variables $x$, $y$, $z$, no two of which are equal,
   $$
   \begin{gathered}
   \mathsf{I} = \lambda x.x, \quad \mathsf{K} = \lambda xy.x, \\
   \mathsf{S} = \lambda xyz.xz(yz).
   \end{gathered}
   $$
   All three are closed pure terms.
:::

## 직관

드브라윈 지표는 정의와 증명에는 편하지만 사람이 읽기에는 불편합니다. $\lambda\lambda\lambda(v_2v_0(v_1v_0))$보다 $\lambda xyz.xz(yz)$가 훨씬 읽기 쉽습니다. 이 항목은 이름을 쓰는 표기를 드브라윈 항 위에 얹습니다. $\lambda x.M$은 "$M$에서 $x$ 자리를 새 $\lambda$에 묶은 항"의 이름이고, 결과는 여전히 드브라윈 항입니다.

$x = v_n$을 묶는 일은 번호표를 다시 붙이는 일입니다. $x$는 새 $\lambda$ 바로 안에서 $0$번이 되고, 다른 변수는 $\lambda$를 하나 넘어야 하므로 번호가 하나 커집니다. 그래서 어떤 이름을 골랐는지는 결과에 남지 않습니다. $\lambda v_3.v_3$도 $\lambda v_8.v_8$도 $\lambda v_0$입니다.

(4)는 거꾸로 가는 길입니다. 추상화 $\lambda P$를 만났을 때 바깥에서 쓰지 않는 이름 $x$를 고르면 $\lambda P$를 $\lambda x.M$으로 읽을 수 있고, 그 $M$은 $P$의 $0$번 자리에 $x$를 넣은 $P[x]$입니다. 책에서 "새 변수 $x$를 잡자"고 하는 말이 이 일입니다. 새 변수는 쓰이지 않은 번호 가운데 가장 작은 것으로 정하면 됩니다.

## 성질의 증명

:::proof
[[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (1)"처럼, 람다 항의 자유 변수의 진술을 "자유 변수의 (1)"처럼 인용한다. $\xi_n$은 단사이다. $m \ne n$이면 $\xi_n(m) \ge 1$이고, 그런 $m$에서 $\xi_n(m) = m + 1$은 $m$을 정하기 때문이다.

**(1)** 합성의 (3)에 의해 $\operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\xi_n}(M)) = \operatorname{sub}_{(N \cdot \sigma) \circ \xi_n}(M)$이다. $(N \cdot \sigma)(\xi_n(n)) = (N \cdot \sigma)(0) = N$이고 $m \ne n$이면 $(N \cdot \sigma)(\xi_n(m)) = (N \cdot \sigma)(m + 1) = \sigma(m)$이므로 $(N \cdot \sigma) \circ \xi_n = \sigma[n := N]$이다. $\sigma = v$로 두면 앞의 등식이다. $\lambda x.M = \lambda P$이면 람다 항의 (2)에 의해 $P = \operatorname{ren}_{\xi_n}(M)$이다.

**(2)** 자유 변수의 (3)에 의해 $\operatorname{FV}(\operatorname{ren}_{\xi_n}(M)) = \{\xi_n(m) : m \in \operatorname{FV}(M)\}$이다. $\xi_n(m) = j + 1$인 것은 정확히 $m = j$이고 $j \ne n$일 때이므로, $j \in \operatorname{FV}(\lambda x.M)$인 것은 정확히 $j \in \operatorname{FV}(M)$이고 $j \ne n$일 때이다. 둘째 문장은 이것을 $k$번 쓴 것이다.

**(3)** 람다 항의 (2)에 의해 $\operatorname{ren}_{\xi_n}(M) = \operatorname{ren}_{\xi_n}(M')$이고, $\xi_n$이 단사이므로 합성의 (8)에 의해 $M = M'$이다.

**(4)** $P[x] = \operatorname{sub}_{v_n \cdot v}(P)$이므로 합성의 (4)에 의해 $\operatorname{ren}_{\xi_n}(P[x]) = \operatorname{sub}_\rho(P)$이고 $\rho = \operatorname{ren}_{\xi_n} \circ (v_n \cdot v)$이다. $\rho(0) = v_{\xi_n(n)} = v_0$이다. $m + 1 \in \operatorname{FV}(P)$이면 $m \in \operatorname{FV}(\lambda P)$이므로 $m \ne n$이고 $\rho(m + 1) = v_{\xi_n(m)} = v_{m+1}$이다. 따라서 $\operatorname{FV}(P)$ 위에서 $\rho$는 $v$와 같고, 자유 변수의 (2)에 의해 $\operatorname{ren}_{\xi_n}(P[x]) = P$이다. 곧 $\lambda x.(P[x]) = \lambda P$이다. 하나뿐인 것은 (3)이다.

**(5)** 추상화 $\lambda P$가 주어졌다고 하자. 자유 변수의 (1)에 의해 $E \cup \operatorname{FV}(\lambda P)$는 위로 유계이고 그 원소가 아닌 가장 작은 수 $n$이 있다. $x = v_n$에 (4)를 쓴다.

**(7)** 이름 바꾸기와 동시 대입의 (4)에 의해 $|\lambda x.M| = 1 + |\operatorname{ren}_{\xi_n}(M)| = 1 + |M|$이다. $y = v_m$이면 $v[n := v_m] = v \circ \xi$인 이름 바꾸기 $\xi$가 있으므로($\xi(n) = m$, 나머지에서 $\xi(k) = k$) 합성의 (1)에 의해 $M[y/x] = \operatorname{ren}_\xi(M)$이고 길이가 같다. 순수한 항에 대한 주장은 이름 바꾸기와 동시 대입의 (5)와 람다 항의 (6)이다.

**(6)** 모든 항이 $T$의 원소라는 것을 길이에 대한 [[strong-induction|강한 귀납법]]으로 보인다. 변수와 상수는 $T$의 원소이다. 적용 $MN$에서 $M$과 $N$은 더 짧으므로 귀납 가정에 의해 $T$의 원소이고 $MN \in T$이다. 추상화는 (5)에 의해 $n \notin E$인 $x = v_n$과 항 $M$으로 $\lambda x.M$이고, (7)에 의해 $M$이 더 짧으므로 $M \in T$이고 $\lambda x.M \in T$이다.

**(8)** $x = v_a$, $y = v_b$, $z = v_c$라 하고 $a$, $b$, $c$는 어느 두 개도 같지 않다고 하자. $\operatorname{ren}_{\xi_a}(v_a) = v_0$이므로 $\lambda x.x = \lambda v_0 = \mathsf{I}$이다. $\lambda y.x = \lambda(v_{\xi_b(a)}) = \lambda v_{a+1}$이고 $\xi_a{\uparrow}(a + 1) = \xi_a(a) + 1 = 1$이므로 $\lambda xy.x = \lambda(\operatorname{ren}_{\xi_a}(\lambda v_{a+1})) = \lambda\lambda v_1 = \mathsf{K}$이다.

$\mathsf{S}$에서는 $x$, $y$, $z$가 차례로 어떤 번호로 바뀌는지만 보면 된다. $xz(yz)$에서 $z$를 추상화하면 번호 $a$, $b$, $c$는 $\xi_c$에 의해 $a + 1$, $b + 1$, $0$이 된다. 다음으로 $y$를 추상화하면 $\lambda$ 하나 안이므로 $\xi_b{\uparrow}$를 거쳐 $\xi_b(a) + 1 = a + 2$, $\xi_b(b) + 1 = 1$, $0$이 된다. 끝으로 $x$를 추상화하면 $\lambda$ 둘 안이므로 $(\xi_a{\uparrow}){\uparrow}$를 거쳐 $\xi_a(a) + 2 = 2$, $1$, $0$이 된다. 따라서 $\lambda xyz.xz(yz) = \lambda\lambda\lambda(v_2v_0(v_1v_0)) = \mathsf{S}$이다. 셋이 닫힌 항이라는 것은 (2)이고, 상수의 기호가 나오지 않으므로 순수한 항이다.
:::

## 예시와 반례

:::example[이름 있는 추상화를 드브라윈 항으로 풀기]
$x = v_0$일 때 $\lambda x.v_1$은 $\lambda v_2$입니다. $v_1$은 $x$가 아니므로 번호가 하나 커집니다. $x = v_1$일 때 $\lambda x.v_1 = \lambda v_0$입니다. 그래서 $\lambda$ 뒤에 점 없이 $v_1$을 쓴 $\lambda v_1$은 이 둘과 모두 다릅니다. $\lambda v_1 = \lambda v_1.v_0$입니다. 인수와 관계없이 바깥의 $0$번 변수를 주는 함수입니다.
:::

:::example[두 가지 대입의 차이]
$M = v_0v_1$이고 $x = v_0$이면 $M[N] = N v_0$이지만 $M[N/x] = N v_1$입니다. 앞의 것은 $(\lambda M)N$에서 $\lambda$를 걷어 낸 항이고, 뒤의 것은 $(\lambda x.M)N$에서 걷어 낸 항입니다. $\lambda x.M = \lambda(v_0v_2)$이고 $(v_0v_2)[N] = N v_1$이므로 (1)과 맞습니다.
:::

:::counterexample[자유롭게 나오는 이름을 고르면 다른 항이 된다]
$P = v_0v_1$이면 $\operatorname{FV}(\lambda P) = \{0\}$입니다. (4)의 조건을 어기고 $x = v_0$을 고르면 $P[x] = v_0v_0$이고 $\lambda x.(P[x]) = \lambda(v_0v_0)$이어서 $\lambda P$와 다릅니다. 조건에 맞게 $x = v_1$을 고르면 $P[x] = v_1v_0$이고 $\lambda x.(v_1v_0) = \lambda(v_0v_1) = \lambda P$입니다.
:::

:::counterexample[같은 이름을 두 번 추상화하면]
$\lambda x.(\lambda x.x)$는 $\lambda\lambda v_0$입니다. 안쪽 추상화가 $x$를 이미 묶었으므로 바깥 추상화에는 묶을 것이 남지 않습니다. $x$와 $y$가 다를 때의 $\lambda xy.x = \lambda\lambda v_1$과 다릅니다. $\lambda x_1 \cdots x_k.M$에서 변수가 서로 다르다고 한 것은 이런 혼동을 피하려는 것입니다.
:::

## 확인 질문

:::check[$\lambda x.(yx)$에서 $x = v_2$, $y = v_0$이면 결과의 드브라윈 항은 무엇인가?]
$\lambda(v_1v_0)$입니다. $y = v_0$은 $x$가 아니므로 $v_1$이 되고 $x = v_2$는 $v_0$이 됩니다. $x$로 $v_5$를 골라도 결과가 같습니다.
:::

:::check[$x$와 $y$가 다를 때 $(\lambda y.x)$의 $x$ 자리에 $y$를 넣은 $(\lambda y.x)[y/x]$는 $\lambda y.y$인가?]
아닙니다. $x = v_0$, $y = v_1$이면 $\lambda y.x = \lambda v_1$이고, $v_0$ 자리에 $v_1$을 넣으면 $\lambda v_2$입니다. 이것은 $z = v_2$로 $\lambda z.y$라 쓸 수 있는 항이고 $\lambda y.y = \lambda v_0$과 다릅니다. 넣은 $y$는 안쪽 $\lambda$에 묶이지 않습니다.
:::
