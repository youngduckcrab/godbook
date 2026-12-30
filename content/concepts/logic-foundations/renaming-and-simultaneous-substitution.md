---
title: 이름 바꾸기와 동시 대입
title_en: Renaming and Simultaneous Substitution
aliases: [람다 항의 대입, 람다 항의 동시 대입, 번호 바꾸기, 드브라윈 지표의 대입, substitution in lambda terms, simultaneous substitution of lambda terms, renaming, shifting]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항의 바깥을 가리키는 변수마다 새 번호를 주는 이름 바꾸기와, 변수마다 항을 주는 동시 대입을 항 위의 재귀로 정한다. 추상화 안으로 들어갈 때 새로 묶인 변수는 그대로 두고 나머지를 한 칸 밀어서, 넣은 항의 변수가 안쪽 λ 에 붙잡히지 않는다. 0번 변수에 항을 넣고 나머지 번호를 하나씩 내리는 대입 M[N] 은 그 특별한 경우이다.
requires: [lambda-term, function-composition, string-of-symbols]
sources:
  - ref: plfa
    loc: "DeBruijn 장, Renaming 절(ext, rename), src/plfa/part2/DeBruijn.lagda.md:538–640; Simultaneous Substitution 절(exts, subst), 648–720; Single substitution 절(_[_]), 728–760; Untyped 장, Renaming, Simultaneous substitution, Single substitution 절, src/plfa/part2/Untyped.lagda.md:232–305"
    checked: original
    note: "출처의 ext, rename, exts, subst, _[_] 이 이 항목의 ξ↑, ren, σ↑, sub, M[N] 이다. 출처의 항은 유형과 맥락이 붙어 있고 이름 바꾸기와 대입은 그 맥락의 변수에서만 정의된다. DeBruijn 장의 언어에는 자연수와 고정점의 항이 더 있고, Untyped 장은 변수, 추상화, 적용만 있는 항에서 같은 함수들을 다시 정한다. 이 항목은 유형 없는 항에 상수를 더 두고 모든 수에 정의된 함수를 쓴다. 예시 '한 칸 밀기와 추상화' 는 DeBruijn 장의 rename S_ M₀ 의 예(618–628행)와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "The De Bruijn Index 절, content/lambda-calculus/syntax/de-bruijn.tex:14–73"
    checked: original
    note: "출처는 드브라윈 항을 정하고 이름 있는 항과 서로 옮기는 함수를 준다. 출처의 대입은 이름 있는 항의 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수 $\mathsf{c}_n$, 람다 항과 그 집합 $\Lambda$, 순수한 항, 길이는 [[lambda-term|람다 항]]의 것이고, "나온다"는 [[string-of-symbols|기호열]]의 것이다. $m$, $n$은 수이고 $M$, $N$, $P$는 항이다. 함수의 합성 $\circ$는 [[function-composition|함수의 합성]]의 것이다.

**이름 바꾸기.** 함수 $\xi : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$을 **이름 바꾸기**(renaming)라 한다. 이름 바꾸기 $\xi{\uparrow}$를
$$\xi{\uparrow}(0) = 0, \quad \xi{\uparrow}(n + 1) = \xi(n) + 1$$
로 정하고, 이름 바꾸기 $\mathsf{s}$를 $\mathsf{s}(n) = n + 1$로 정한다. 모든 이름 바꾸기 $\xi$에 대하여 함수 $\operatorname{ren}_\xi : \Lambda \to \Lambda$를 다음 등식으로 정한다.
$$
\begin{gathered}
\operatorname{ren}_\xi(v_n) = v_{\xi(n)}, \quad \operatorname{ren}_\xi(\mathsf{c}_n) = \mathsf{c}_n, \\
\operatorname{ren}_\xi(MN) = \operatorname{ren}_\xi(M)\, \operatorname{ren}_\xi(N), \\
\operatorname{ren}_\xi(\lambda M) = \lambda\bigl(\operatorname{ren}_{\xi{\uparrow}}(M)\bigr)
\end{gathered}
$$

**동시 대입.** 함수 $\sigma : \mathbb{Z}_{\ge 0} \to \Lambda$를 **대입**(substitution)이라 한다. 대입 $\sigma{\uparrow}$를
$$
\begin{gathered}
\sigma{\uparrow}(0) = v_0, \\
\sigma{\uparrow}(n + 1) = \operatorname{ren}_{\mathsf{s}}(\sigma(n))
\end{gathered}
$$
으로 정한다. 모든 대입 $\sigma$에 대하여 함수 $\operatorname{sub}_\sigma : \Lambda \to \Lambda$를 다음 등식으로 정한다.
$$
\begin{gathered}
\operatorname{sub}_\sigma(v_n) = \sigma(n), \quad \operatorname{sub}_\sigma(\mathsf{c}_n) = \mathsf{c}_n, \\
\operatorname{sub}_\sigma(MN) = \operatorname{sub}_\sigma(M)\, \operatorname{sub}_\sigma(N), \\
\operatorname{sub}_\sigma(\lambda M) = \lambda\bigl(\operatorname{sub}_{\sigma{\uparrow}}(M)\bigr)
\end{gathered}
$$

**변수 하나에 넣기.** 수 $n$에서 값이 $v_n$인 대입을 $v$로 쓴다. 항 $N$과 대입 $\sigma$에 대하여 대입 $N \cdot \sigma$를
$$
\begin{gathered}
(N \cdot \sigma)(0) = N, \\
(N \cdot \sigma)(n + 1) = \sigma(n)
\end{gathered}
$$
으로 정하고,
$$M[N] = \operatorname{sub}_{N \cdot v}(M)$$
으로 쓴다. 곧 $M[N]$은 $0$번 변수에 $N$을 넣고 나머지 변수의 번호를 하나씩 내린 항이다.

다음이 성립한다.

1. 위의 등식을 모든 이름 바꾸기 $\xi$에서 만족하는 함수들 $\operatorname{ren}_\xi$와, 모든 대입 $\sigma$에서 만족하는 함수들 $\operatorname{sub}_\sigma$는 정확히 한 가지로 정해진다.
2. $\Lambda$ 위의 기호열 $\langle N_1, \dots, N_k \rangle$($k \ge 0$)에 대하여
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(M N_1 \cdots N_k) \\
   &\quad = \operatorname{sub}_\sigma(M) \operatorname{sub}_\sigma(N_1) \cdots \\
   &\qquad\quad \operatorname{sub}_\sigma(N_k)
   \end{aligned}
   $$
   이고, $\operatorname{ren}_\xi$도 그렇다.
3. $v_0[N] = N$, $v_{n+1}[N] = v_n$, $\mathsf{c}_n[N] = \mathsf{c}_n$, $(MP)[N] = M[N]\, P[N]$이고 $(\lambda M)[N] = \lambda(\operatorname{sub}_{(N \cdot v){\uparrow}}(M))$이다.
4. (이름 바꾸기는 모양을 지킨다) $|\operatorname{ren}_\xi(M)| = |M|$이다. $\operatorname{ren}_\xi(M)$이 변수, 상수, 적용, 추상화인 것은 각각 정확히 $M$이 그러할 때이다. $\operatorname{ren}_\xi(M) = P'Q'$이면 $M = PQ$, $\operatorname{ren}_\xi(P) = P'$, $\operatorname{ren}_\xi(Q) = Q'$인 항 $P$, $Q$가 있고, $\operatorname{ren}_\xi(M) = \lambda P'$이면 $M = \lambda P$, $\operatorname{ren}_{\xi{\uparrow}}(P) = P'$인 항 $P$가 있다.
5. (새 기호가 생기지 않는다) $a$가 기호 $\lambda$이거나 상수의 기호 $(8, n)$이라 하자. $a$가 $\operatorname{ren}_\xi(M)$에 나오는 것은 정확히 $M$에 나올 때이다. $a$가 $\operatorname{sub}_\sigma(M)$에 나오면 $a$는 $M$에 나오거나 어떤 수 $m$의 $\sigma(m)$에 나온다. 특히 $\operatorname{ren}_\xi(M)$이 순수한 항인 것은 정확히 $M$이 순수한 항일 때이고, $M$과 모든 $\sigma(m)$이 순수한 항이면 $\operatorname{sub}_\sigma(M)$도 순수한 항이며, $M$, $N$이 순수한 항이면 $M[N]$도 순수한 항이다.
:::

:::english
Numbers, variables $v_n$, constants $\mathsf{c}_n$, lambda terms and their set $\Lambda$, pure terms and length are as in "lambda term", and "occurs" is as in "string of symbols". $m$, $n$ are numbers and $M$, $N$, $P$ are terms. Composition $\circ$ is as in "function composition".

**Renaming.** A function $\xi : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ is called a **renaming**. Define the renaming $\xi{\uparrow}$ by
$$\xi{\uparrow}(0) = 0, \quad \xi{\uparrow}(n + 1) = \xi(n) + 1,$$
and the renaming $\mathsf{s}$ by $\mathsf{s}(n) = n + 1$. For all renamings $\xi$ define functions $\operatorname{ren}_\xi : \Lambda \to \Lambda$ by
$$
\begin{gathered}
\operatorname{ren}_\xi(v_n) = v_{\xi(n)}, \quad \operatorname{ren}_\xi(\mathsf{c}_n) = \mathsf{c}_n, \\
\operatorname{ren}_\xi(MN) = \operatorname{ren}_\xi(M)\, \operatorname{ren}_\xi(N), \\
\operatorname{ren}_\xi(\lambda M) = \lambda\bigl(\operatorname{ren}_{\xi{\uparrow}}(M)\bigr).
\end{gathered}
$$

**Simultaneous substitution.** A function $\sigma : \mathbb{Z}_{\ge 0} \to \Lambda$ is called a **substitution**. Define the substitution $\sigma{\uparrow}$ by
$$
\begin{gathered}
\sigma{\uparrow}(0) = v_0, \\
\sigma{\uparrow}(n + 1) = \operatorname{ren}_{\mathsf{s}}(\sigma(n)).
\end{gathered}
$$
For all substitutions $\sigma$ define functions $\operatorname{sub}_\sigma : \Lambda \to \Lambda$ by
$$
\begin{gathered}
\operatorname{sub}_\sigma(v_n) = \sigma(n), \quad \operatorname{sub}_\sigma(\mathsf{c}_n) = \mathsf{c}_n, \\
\operatorname{sub}_\sigma(MN) = \operatorname{sub}_\sigma(M)\, \operatorname{sub}_\sigma(N), \\
\operatorname{sub}_\sigma(\lambda M) = \lambda\bigl(\operatorname{sub}_{\sigma{\uparrow}}(M)\bigr).
\end{gathered}
$$

**Substituting for one variable.** The substitution whose value at $n$ is $v_n$ is written $v$. For a term $N$ and a substitution $\sigma$ define the substitution $N \cdot \sigma$ by
$$
\begin{gathered}
(N \cdot \sigma)(0) = N, \\
(N \cdot \sigma)(n + 1) = \sigma(n),
\end{gathered}
$$
and write
$$M[N] = \operatorname{sub}_{N \cdot v}(M).$$
Thus $M[N]$ is obtained by putting $N$ for variable number $0$ and lowering the numbers of the other variables by one.

The following hold.

1. The functions $\operatorname{ren}_\xi$ satisfying the equations above for all renamings $\xi$, and the functions $\operatorname{sub}_\sigma$ satisfying them for all substitutions $\sigma$, are determined in exactly one way.
2. For a string $\langle N_1, \dots, N_k \rangle$ over $\Lambda$ ($k \ge 0$),
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(M N_1 \cdots N_k) \\
   &\quad = \operatorname{sub}_\sigma(M) \operatorname{sub}_\sigma(N_1) \cdots \\
   &\qquad\quad \operatorname{sub}_\sigma(N_k),
   \end{aligned}
   $$
   and likewise for $\operatorname{ren}_\xi$.
3. $v_0[N] = N$, $v_{n+1}[N] = v_n$, $\mathsf{c}_n[N] = \mathsf{c}_n$, $(MP)[N] = M[N]\, P[N]$ and $(\lambda M)[N] = \lambda(\operatorname{sub}_{(N \cdot v){\uparrow}}(M))$.
4. (Renaming keeps the shape) $|\operatorname{ren}_\xi(M)| = |M|$. $\operatorname{ren}_\xi(M)$ is a variable, a constant, an application, an abstraction exactly when $M$ is, respectively. If $\operatorname{ren}_\xi(M) = P'Q'$, there are terms $P$, $Q$ with $M = PQ$, $\operatorname{ren}_\xi(P) = P'$, $\operatorname{ren}_\xi(Q) = Q'$; if $\operatorname{ren}_\xi(M) = \lambda P'$, there is a term $P$ with $M = \lambda P$ and $\operatorname{ren}_{\xi{\uparrow}}(P) = P'$.
5. (No new symbols) Let $a$ be the symbol $\lambda$ or a constant symbol $(8, n)$. Then $a$ occurs in $\operatorname{ren}_\xi(M)$ exactly when it occurs in $M$. If $a$ occurs in $\operatorname{sub}_\sigma(M)$, then $a$ occurs in $M$ or in $\sigma(m)$ for some number $m$. In particular $\operatorname{ren}_\xi(M)$ is a pure term exactly when $M$ is; if $M$ and all $\sigma(m)$ are pure terms, so is $\operatorname{sub}_\sigma(M)$; and if $M$, $N$ are pure terms, so is $M[N]$.
:::

## 직관

$(\lambda M)N$을 계산한다는 것은 $M$에서 맨 앞의 $\lambda$를 가리키는 자리에 $N$을 넣는다는 것입니다. 할 일이 셋 있습니다. 맨 앞의 $\lambda$를 가리키는 변수를 $N$으로 바꾸고, $\lambda$가 하나 없어졌으므로 그 바깥을 가리키던 변수의 번호를 하나씩 내리고, $N$이 다른 $\lambda$ 안으로 들어갈 때는 $N$의 변수를 그만큼 밀어 올립니다. 셋째를 빠뜨리면 $N$의 변수가 엉뚱한 $\lambda$에 붙잡힙니다.

번호를 바꾸는 일과 항을 넣는 일을 따로 정하면 정의가 짧아집니다. $\xi{\uparrow}$와 $\sigma{\uparrow}$는 "$\lambda$ 하나 안에서 본 $\xi$와 $\sigma$"입니다. 안에서 $0$번은 새로 묶인 변수이므로 건드리지 않고, 안의 $n + 1$번은 밖의 $n$번이므로 밖에서 하던 대로 한 뒤 결과를 한 칸 밀어 올립니다.

변수 하나가 아니라 모든 변수에 한꺼번에 넣는 것을 기본으로 삼는 까닭은 재귀에 있습니다. $M[N]$만 정하려 해도 $\lambda$ 안으로 들어가면 "$0$번은 그대로, $1$번에 $N$, 나머지는 하나 내리기"를 해야 하고, 한 겹 더 들어가면 또 달라집니다. 이 모두가 동시 대입의 특별한 경우입니다.

## 성질의 증명

:::proof
**(1)** 두 정의 모두 $\xi$나 $\sigma$가 추상화 안에서 바뀌므로, 항마다 "$\xi$를 받아 항을 주는 함수"를 값으로 정하는 재귀로 읽는다.

$R$을 이름 바꾸기 전체의 집합, $Y$를 $R$에서 $\Lambda$로의 함수 전체의 집합이라 하자. [[lambda-term|람다 항]]의 (3)을 $Y$에 쓴다. $h(n)$은 $\xi$에서 값이 $v_{\xi(n)}$인 함수, $h'(n)$은 값이 늘 $\mathsf{c}_n$인 함수, $G((M, f), (N, g))$는 $\xi$에서 값이 $f(\xi)\, g(\xi)$인 함수, $G'(M, f)$는 $\xi$에서 값이 $\lambda(f(\xi{\uparrow}))$인 함수로 둔다. 그러면 함수 $F : \Lambda \to Y$가 정확히 하나 정해지고, $\operatorname{ren}_\xi(M) = F(M)(\xi)$로 두면 $F$의 등식이 곧 $\operatorname{ren}$의 등식이다. 거꾸로 등식을 만족하는 $\operatorname{ren}$은 이 식으로 그런 $F$를 주므로 하나뿐이다.

$\operatorname{ren}$이 정해졌으므로 $\sigma{\uparrow}$가 정해진다. 대입 전체의 집합을 $R$ 대신, $\sigma{\uparrow}$를 $\xi{\uparrow}$ 대신 쓰고 $h(n)$을 $\sigma$에서 값이 $\sigma(n)$인 함수로 두면 $\operatorname{sub}$도 같다.

**(2)** $k = 0$이면 두 변이 같다. $M N_1 \cdots N_{k+1} = (M N_1 \cdots N_k)N_{k+1}$에 적용의 등식을 쓰면 $k$에서 $k + 1$로 간다.

**(3)** 정의의 등식에 $\sigma = N \cdot v$를 넣은 것이다.

**(4)** 정의의 등식에서 $\operatorname{ren}_\xi$는 변수를 변수로, 상수를 상수로, 적용을 적용으로, 추상화를 추상화로 보낸다. 람다 항의 (2)에 의해 네 꼴은 겹치지 않으므로 둘째 문장이 성립한다. 셋째 문장은 둘째 문장으로 $M$의 꼴을 정한 뒤 람다 항의 (2)로 성분을 견주면 나온다. 길이는 모든 $\xi$에 대한 주장으로 두고 항에 대한 귀납법을 쓴다. $|\operatorname{ren}_\xi(\lambda M)| = 1 + |\operatorname{ren}_{\xi{\uparrow}}(M)| = 1 + |M|$이고 나머지 경우도 람다 항의 (4)에서 나온다.

**(5)** 두 주장을 모든 $\xi$, 모든 $\sigma$에 대한 주장으로 두고 항에 대한 귀납법을 쓴다. 이름 바꾸기에서는 $M$이 변수이면 두 변 모두에 $a$가 나오지 않고, 상수이면 두 변이 같다. $M = PQ$이면 $a \ne @$이므로 $a$가 나오는 것은 $P$나 $Q$에 나오는 것이고, $M = \lambda P$이면 $a = \lambda$이거나 $a$가 $P$에 나오는 것이다. 귀납 가정을 $\xi$와 $\xi{\uparrow}$에 쓴다.

대입에서는 $M = v_n$이면 $a$가 $\sigma(n)$에 나오고, $M = \mathsf{c}_n$이면 $a$가 $M$에 나온다. $M = PQ$이면 귀납 가정에서 바로 나온다. $M = \lambda P$라 하자. $a = \lambda$이면 $a$는 $M$에 나온다. 그렇지 않으면 $a$는 $\operatorname{sub}_{\sigma{\uparrow}}(P)$에 나오므로 귀납 가정에 의해 $P$에 나오거나 어떤 $\sigma{\uparrow}(m)$에 나온다. 뒤의 경우 $\sigma{\uparrow}(0) = v_0$에는 $a$가 나오지 않으므로 $m = m' + 1$이고, $a$는 $\operatorname{ren}_{\mathsf{s}}(\sigma(m'))$에 나오므로 앞의 주장에 의해 $\sigma(m')$에 나온다.

순수한 항에 대한 주장은 상수의 기호에 이것을 쓴 것이다. $N \cdot v$의 값은 $N$과 변수뿐이고 변수는 순수한 항이다.
:::

## 예시와 반례

:::example[M에 N을 넣는 계산]
$M = v_0 v_1 (\lambda(v_0 v_1 v_2))$라 하고 $M[N]$을 계산합니다. 앞의 두 변수에서는 $v_0[N] = N$, $v_1[N] = v_0$입니다. 추상화 안에서는 $(N \cdot v){\uparrow}$를 씁니다. 그 값은 $0$에서 $v_0$, $1$에서 $\operatorname{ren}_{\mathsf{s}}(N)$, $2$에서 $\operatorname{ren}_{\mathsf{s}}(v_0) = v_1$입니다. 그래서
$$
M[N] = N\, v_0\, \bigl(\lambda(v_0\, \operatorname{ren}_{\mathsf{s}}(N)\, v_1)\bigr)
$$
입니다. $N = v_3$이면 $v_3 v_0 (\lambda(v_0 v_4 v_1))$입니다. 안에서 본 바깥의 $3$번 변수가 $v_4$입니다.
:::

:::example[한 칸 밀기와 추상화]
$\operatorname{ren}_{\mathsf{s}}(\lambda(v_0 v_1)) = \lambda(v_0 v_2)$입니다. $\mathsf{s}{\uparrow}$의 값이 $0$에서 $0$, $1$에서 $2$이기 때문입니다. 묶인 변수 $v_0$은 그대로이고, 바깥의 $0$번을 가리키던 $v_1$만 바깥의 $1$번을 가리키는 $v_2$로 바뀝니다.
:::

:::counterexample[밀어 올리지 않으면 변수가 붙잡힌다]
$\sigma{\uparrow}(n + 1)$을 $\operatorname{ren}_{\mathsf{s}}(\sigma(n))$이 아니라 $\sigma(n)$으로 잘못 정했다고 합시다. 그러면 $(\lambda v_1)[v_0]$은 $\lambda v_0$이 됩니다. $\lambda v_1$은 인수가 무엇이든 바깥의 $0$번 변수를 주는 함수인데, 결과는 인수를 그대로 돌려주는 함수입니다. 바른 값은 $\lambda(\operatorname{ren}_{\mathsf{s}}(v_0)) = \lambda v_1$입니다.
:::

:::counterexample[순수한 항에 넣어도 순수하지 않을 수 있다]
$M = v_0$은 순수한 항이지만 $M[\mathsf{c}_0] = \mathsf{c}_0$은 순수한 항이 아닙니다. (5)에서 넣는 항도 순수하다는 조건이 필요합니다. 거꾸로 $v_1[\mathsf{c}_0] = v_0$처럼 넣은 항이 결과에 나오지 않을 수도 있습니다.
:::

## 확인 질문

:::check[$(\lambda\lambda v_2)[N]$은 무엇인가?]
$\lambda\lambda(\operatorname{ren}_{\mathsf{s}}(\operatorname{ren}_{\mathsf{s}}(N)))$입니다. $\lambda$ 둘 안의 $v_2$는 바깥의 $0$번 변수입니다. $N$은 $\lambda$ 둘을 지나 들어가므로 두 번 밀립니다. $\lambda\lambda v_3$이라면 바깥의 $1$번 변수이므로 $(\lambda\lambda v_3)[N] = \lambda\lambda v_2$입니다.
:::

:::check[$\operatorname{sub}_\sigma(M)$이 적용이면 $M$도 적용인가?]
아닙니다. $\sigma(0) = v_1v_1$이면 $\operatorname{sub}_\sigma(v_0) = v_1v_1$입니다. (4)는 이름 바꾸기에서만 성립합니다. 이름 바꾸기는 변수를 변수로 보내지만 대입은 변수를 아무 항으로나 보냅니다.
:::
