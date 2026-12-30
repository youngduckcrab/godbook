---
title: 람다 항의 자유 변수
title_en: Free Variables of a Lambda Term
aliases: [람다 항에 자유롭게 나오는 변수, 닫힌 람다 항, 결합자, free variable of a lambda term, closed lambda term, combinator, 조합자]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항이 바깥에서 가리키는 변수의 번호 전체의 집합을 항 위의 재귀로 정한다. 추상화에서는 0번을 버리고 나머지를 하나씩 내린다. 이 집합은 유한하고, 대입의 결과는 이 집합 위의 값으로만 정해지며, 대입한 항의 자유 변수를 계산할 수 있다. 자유 변수가 없는 항을 닫힌 람다 항이라 하고, 닫힌 항은 어떤 대입으로도 변하지 않는다.
requires: [composition-of-substitutions, renaming-and-simultaneous-substitution, lambda-term, finite-set, subset-of-finite-set, well-ordering-principle, set-operations, free-variables-and-sentences]
sources:
  - ref: selinger-lambda-calculus
    loc: "2.2절 Free and bound variables, α-equivalence, 자유 변수의 집합의 정의, p.13–14"
    checked: original
    note: "출처는 이름 있는 항에서 FV(x) = {x}, FV(MN) = FV(M) ∪ FV(N), FV(λx.M) = FV(M) \\ {x} 로 정한다. 이 항목은 드브라윈 항에서 번호의 집합으로 정하므로 추상화의 경우가 다르다."
  - ref: open-logic-project-text
    loc: "Free Variables 절, Definition def:fv, 닫힌 항과 결합자의 정의, Lemma lem:fv, content/lambda-calculus/syntax/free-variables.tex:55–106; Substitution 절, Theorem thm:notinfv, thm:infv, content/lambda-calculus/syntax/substitution.tex:63–66, 95–98"
    checked: original
    note: "출처의 lem:fv 는 자유 변수의 집합이 추상화와 적용의 경우에 어떻게 계산되는지를 말하고 증명을 연습문제로 둔다. 닫힌 항을 결합자라고도 부른다. thm:notinfv 와 thm:infv 는 이름 있는 변수에 항을 넣은 결과의 자유 변수를 계산하며, (3)은 드브라윈 항에서 그에 해당하는 사실이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수, [[lambda-term|람다 항]], 순수한 항은 람다 항 항목의 것이고, 이름 바꾸기 $\xi$, $\mathsf{s}$와 $\operatorname{ren}_\xi$, 대입 $\sigma$와 $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이다. 합집합과 부분집합은 [[set-operations|집합 연산]]의 것이다.

**자유 변수.** 람다 항 $M$에 대하여 수의 집합 $\operatorname{FV}(M) \subseteq \mathbb{Z}_{\ge 0}$을 다음 등식으로 정한다. $n$은 수이다.
$$
\begin{gathered}
\operatorname{FV}(v_n) = \{n\}, \\
\operatorname{FV}(\mathsf{c}_n) = \emptyset, \\
\operatorname{FV}(MN) = \operatorname{FV}(M) \cup \operatorname{FV}(N), \\
\operatorname{FV}(\lambda M) = \{n : n + 1 \in \operatorname{FV}(M)\}
\end{gathered}
$$
$n \in \operatorname{FV}(M)$이면 $v_n$을 $M$의 **자유 변수**(free variable)라 하고 "$v_n$이 $M$에 자유롭게 나온다"고 한다. 글자 $x$가 변수 $v_n$을 나타낼 때 $n \in \operatorname{FV}(M)$을 $x \in \operatorname{FV}(M)$으로, 집합 $\{n\}$을 $\{x\}$로 줄여 쓴다.

**닫힌 람다 항.** $\operatorname{FV}(M) = \emptyset$인 항 $M$을 **닫힌 람다 항**(closed lambda term), 줄여서 닫힌 항이라 한다.

이 $\operatorname{FV}$는 1차 논리의 [[free-variables-and-sentences|자유 변수와 문장]]의 $\operatorname{FV}$와 다른 함수이다. 그것은 논리식에서 정의되고 값이 변수 기호의 집합이며, 이것은 람다 항에서 정의되고 값이 수의 집합이다.

수의 집합 $E$가 **위로 유계**라는 것은 $E$의 모든 원소가 $b$보다 작은 수 $b$가 있다는 것이다.

다음이 성립한다. $M$, $N$은 항이다.

1. (유한성) $\operatorname{FV}(M)$은 위로 유계이다. 위로 유계인 수의 집합은 [[finite-set|유한집합]]이고, 위로 유계인 수의 집합 둘의 합집합과 그 부분집합도 위로 유계이다. $E$가 위로 유계인 수의 집합이면 $E$의 원소가 아닌 수가 있고, 그 가운데 가장 작은 것이 정확히 하나 있다.
2. (대입은 자유 변수에서만 본다) 모든 $n \in \operatorname{FV}(M)$에서 $\sigma(n) = \tau(n)$이면 $\operatorname{sub}_\sigma(M) = \operatorname{sub}_\tau(M)$이다. 모든 $n \in \operatorname{FV}(M)$에서 $\xi(n) = \eta(n)$이면 $\operatorname{ren}_\xi(M) = \operatorname{ren}_\eta(M)$이다. 특히 모든 $n \in \operatorname{FV}(M)$에서 $\sigma(n) = v_n$이면 $\operatorname{sub}_\sigma(M) = M$이다.
3. (대입한 항의 자유 변수)
   $$
   \begin{aligned}
   &\operatorname{FV}(\operatorname{ren}_\xi(M)) \\
   &\quad = \{\xi(n) : n \in \operatorname{FV}(M)\}, \\
   &\operatorname{FV}(\operatorname{sub}_\sigma(M)) \\
   &\quad = \bigcup_{n \in \operatorname{FV}(M)} \operatorname{FV}(\sigma(n))
   \end{aligned}
   $$
   이다. $\operatorname{FV}(M[N])$은 $0 \in \operatorname{FV}(M)$이면 $\operatorname{FV}(\lambda M) \cup \operatorname{FV}(N)$이고, $0 \notin \operatorname{FV}(M)$이면 $\operatorname{FV}(\lambda M)$이다. 특히 $\operatorname{FV}(M[N]) \subseteq \operatorname{FV}((\lambda M)N)$이다.
4. (닫힌 항) $M$이 닫힌 항이면 모든 대입 $\sigma$와 이름 바꾸기 $\xi$에서 $\operatorname{sub}_\sigma(M) = \operatorname{ren}_\xi(M) = M$이다. 상수는 닫힌 항이고 변수는 닫힌 항이 아니다. $MN$이 닫힌 항인 것은 정확히 $M$과 $N$이 둘 다 닫힌 항일 때이다. $\lambda M$이 닫힌 항인 것은 정확히 $\operatorname{FV}(M) \subseteq \{0\}$일 때이고, 이때 닫힌 항 $N$마다 $M[N]$은 닫힌 항이다. 모든 $n \in \operatorname{FV}(M)$에서 $\sigma(n)$이 닫힌 항이면 $\operatorname{sub}_\sigma(M)$은 닫힌 항이다.
5. ($0$번 변수가 없는 항) $0 \notin \operatorname{FV}(M)$인 것은 정확히 $M = \operatorname{ren}_{\mathsf{s}}(P)$인 항 $P$가 있을 때이다. 이때 $P$는 하나뿐이고, 모든 항 $N$에서 $M[N] = P$이며, $|P| = |M|$이고 $\operatorname{FV}(P) = \operatorname{FV}(\lambda M)$이다.
:::

:::english
Numbers, variables $v_n$, constants, lambda terms and pure terms are as in "lambda term"; renamings $\xi$, $\mathsf{s}$ and $\operatorname{ren}_\xi$, substitutions $\sigma$ and $\operatorname{sub}_\sigma$, and $M[N]$ are as in "renaming and simultaneous substitution". Unions and subsets are as in "set operations".

**Free variables.** For a lambda term $M$ define a set of numbers $\operatorname{FV}(M) \subseteq \mathbb{Z}_{\ge 0}$ as follows, where $n$ is a number.
$$
\begin{gathered}
\operatorname{FV}(v_n) = \{n\}, \\
\operatorname{FV}(\mathsf{c}_n) = \emptyset, \\
\operatorname{FV}(MN) = \operatorname{FV}(M) \cup \operatorname{FV}(N), \\
\operatorname{FV}(\lambda M) = \{n : n + 1 \in \operatorname{FV}(M)\}.
\end{gathered}
$$
If $n \in \operatorname{FV}(M)$, then $v_n$ is called a **free variable** of $M$, and we say that $v_n$ occurs free in $M$. When a letter $x$ denotes the variable $v_n$, we write $x \in \operatorname{FV}(M)$ for $n \in \operatorname{FV}(M)$ and $\{x\}$ for the set $\{n\}$.

**Closed lambda terms.** A term $M$ with $\operatorname{FV}(M) = \emptyset$ is called a **closed lambda term**, or a closed term for short.

This $\operatorname{FV}$ is a different function from the $\operatorname{FV}$ of first-order logic in "free variables and sentences": that one is defined on formulas and its values are sets of variable symbols, while this one is defined on lambda terms and its values are sets of numbers.

A set $E$ of numbers is **bounded above** if there is a number $b$ such that every element of $E$ is less than $b$.

The following hold, where $M$, $N$ are terms.

1. (Finiteness) $\operatorname{FV}(M)$ is bounded above. A set of numbers that is bounded above is finite, and unions of two such sets and subsets of such sets are bounded above. If $E$ is a set of numbers that is bounded above, there is a number not in $E$, and there is exactly one least such number.
2. (Substitution looks only at free variables) If $\sigma(n) = \tau(n)$ for all $n \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) = \operatorname{sub}_\tau(M)$. If $\xi(n) = \eta(n)$ for all $n \in \operatorname{FV}(M)$, then $\operatorname{ren}_\xi(M) = \operatorname{ren}_\eta(M)$. In particular, if $\sigma(n) = v_n$ for all $n \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) = M$.
3. (Free variables after substitution)
   $$
   \begin{aligned}
   &\operatorname{FV}(\operatorname{ren}_\xi(M)) \\
   &\quad = \{\xi(n) : n \in \operatorname{FV}(M)\}, \\
   &\operatorname{FV}(\operatorname{sub}_\sigma(M)) \\
   &\quad = \bigcup_{n \in \operatorname{FV}(M)} \operatorname{FV}(\sigma(n)).
   \end{aligned}
   $$
   $\operatorname{FV}(M[N])$ is $\operatorname{FV}(\lambda M) \cup \operatorname{FV}(N)$ if $0 \in \operatorname{FV}(M)$, and $\operatorname{FV}(\lambda M)$ if $0 \notin \operatorname{FV}(M)$. In particular $\operatorname{FV}(M[N]) \subseteq \operatorname{FV}((\lambda M)N)$.
4. (Closed terms) If $M$ is closed, then $\operatorname{sub}_\sigma(M) = \operatorname{ren}_\xi(M) = M$ for all substitutions $\sigma$ and renamings $\xi$. Constants are closed and variables are not. $MN$ is closed exactly when both $M$ and $N$ are. $\lambda M$ is closed exactly when $\operatorname{FV}(M) \subseteq \{0\}$, and in that case $M[N]$ is closed for every closed term $N$. If $\sigma(n)$ is closed for all $n \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M)$ is closed.
5. (Terms without variable number $0$) $0 \notin \operatorname{FV}(M)$ exactly when there is a term $P$ with $M = \operatorname{ren}_{\mathsf{s}}(P)$. In that case $P$ is unique, $M[N] = P$ for every term $N$, $|P| = |M|$, and $\operatorname{FV}(P) = \operatorname{FV}(\lambda M)$.
:::

## 직관

$\lambda(v_0 v_1)$에서 $v_0$은 앞의 $\lambda$를 가리키고 $v_1$은 바깥을 가리킵니다. 바깥에서 보면 이 항은 바깥의 $0$번 변수 하나를 쓰고 있습니다. 그래서 $\operatorname{FV}(\lambda(v_0v_1)) = \{0\}$입니다. 안에서 $1$번이던 것이 $\lambda$ 하나를 벗겨 낸 바깥에서는 $0$번이 됩니다.

대입 $\operatorname{sub}_\sigma$는 무한히 많은 칸을 가진 표 $\sigma$를 쓰지만, 항 하나에서 실제로 읽는 칸은 유한 개입니다. (2)는 읽지 않는 칸을 마음대로 바꾸어도 된다는 말입니다. 대입에 관한 등식을 확인할 때 자유 변수에서만 보면 되므로 할 일이 줄어듭니다.

닫힌 항은 바깥을 전혀 가리키지 않는 항입니다. 밀어 올려도 내려도 그대로이고, 다른 항 안 어디에 넣어도 모양이 바뀌지 않습니다. 수나 참·거짓을 항으로 나타낼 때 닫힌 항을 쓰면 번호를 걱정하지 않아도 됩니다.

## 성질의 증명

:::proof
$\operatorname{FV}$는 람다 항의 (3)에 의해 정확히 하나 정해진다($Y$는 $\mathbb{Z}_{\ge 0}$의 부분집합 전체의 집합이다). [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (1)"처럼 인용한다.

**(1)** $\operatorname{FV}(v_n)$에는 $b = n + 1$, $\operatorname{FV}(\mathsf{c}_n)$에는 $b = 0$을 쓴다. $b$, $b'$이 $\operatorname{FV}(M)$과 $\operatorname{FV}(N)$의 그런 수이면 둘 가운데 작지 않은 것이 $\operatorname{FV}(MN)$의 그런 수이고, $\operatorname{FV}(\lambda M)$에는 $b$를 쓴다($n + 1 < b$이면 $n < b$이다). 합집합과 부분집합에 대한 주장도 이 말에 들어 있다. $i$에서 값이 $i - 1$인 함수는 $\{1, \dots, b\}$에서 $b$보다 작은 수 전체의 집합으로의 전단사이므로 뒤의 집합은 유한집합이고, 그 부분집합도 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 끝으로 $E$의 원소가 모두 $b$보다 작으면 $b \notin E$이므로 $E$의 원소가 아닌 수의 집합은 공집합이 아니고 아래로 유계이다. [[well-ordering-principle|정렬 원리]]의 (1)과 (3)에 의해 최소 원소가 정확히 하나 있다.

**(2)** 모든 $\sigma$, $\tau$에 대한 주장으로 두고 항에 대한 귀납법을 쓴다. 변수, 상수, 적용의 경우는 정의에서 나온다. $M = \lambda P$라 하고 모든 $n \in \operatorname{FV}(\lambda P)$에서 $\sigma(n) = \tau(n)$이라 하자. $m \in \operatorname{FV}(P)$이면 $m = 0$이고 $\sigma{\uparrow}(0) = v_0 = \tau{\uparrow}(0)$이거나, $m = n + 1$, $n \in \operatorname{FV}(\lambda P)$이고 $\sigma{\uparrow}(m) = \operatorname{ren}_{\mathsf{s}}(\sigma(n)) = \tau{\uparrow}(m)$이다. 귀납 가정에 의해 $\operatorname{sub}_{\sigma{\uparrow}}(P) = \operatorname{sub}_{\tau{\uparrow}}(P)$이다. 이름 바꾸기의 주장은 합성의 (1)에 의해 $\sigma = v \circ \xi$, $\tau = v \circ \eta$로 둔 것이고, 마지막 문장은 $\tau = v$로 둔 것이다.

**(3)** 첫째 등식을 모든 $\xi$에 대한 주장으로 두고 귀납한다. 추상화의 경우만 적는다. 귀납 가정에 의해 $\operatorname{FV}(\operatorname{ren}_{\xi{\uparrow}}(P)) = \{\xi{\uparrow}(m) : m \in \operatorname{FV}(P)\}$이다. $\xi{\uparrow}(m) = k + 1$인 것은 정확히 어떤 $n$에서 $m = n + 1$이고 $\xi(n) = k$일 때이므로
$$
\begin{aligned}
&\operatorname{FV}(\operatorname{ren}_\xi(\lambda P)) \\
&= \{\xi(n) : n + 1 \in \operatorname{FV}(P)\} \\
&= \{\xi(n) : n \in \operatorname{FV}(\lambda P)\}
\end{aligned}
$$
이다.

둘째 등식도 추상화의 경우만 적는다. $k \in \operatorname{FV}(\operatorname{sub}_\sigma(\lambda P))$인 것은 귀납 가정에 의해 정확히 $k + 1 \in \operatorname{FV}(\sigma{\uparrow}(m))$인 $m \in \operatorname{FV}(P)$가 있을 때이다. $m = 0$이면 $\operatorname{FV}(v_0) = \{0\}$이므로 그럴 수 없다. $m = n + 1$이면 첫째 등식에 의해 $\operatorname{FV}(\operatorname{ren}_{\mathsf{s}}(\sigma(n))) = \{j + 1 : j \in \operatorname{FV}(\sigma(n))\}$이므로 조건은 $k \in \operatorname{FV}(\sigma(n))$이다. $n + 1 \in \operatorname{FV}(P)$는 $n \in \operatorname{FV}(\lambda P)$와 같으므로 둘째 등식이 성립한다.

$\sigma = N \cdot v$로 두면 $m = 0 \in \operatorname{FV}(M)$이 $\operatorname{FV}(N)$을, $m = n + 1 \in \operatorname{FV}(M)$이 $\{n\}$을 준다. 뒤의 $n$ 전체는 $\operatorname{FV}(\lambda M)$이다.

**(4)** 첫 문장은 (2)이고, 닫힌 항의 자유 변수가 없으므로 조건이 저절로 성립한다. 다음 세 문장은 정의이다. $\lambda M$이 닫힌 항이고 $N$이 닫힌 항이면 (3)에 의해 $\operatorname{FV}(M[N]) \subseteq \operatorname{FV}(\lambda M) \cup \operatorname{FV}(N) = \emptyset$이다. 마지막 문장도 (3)이다.

**(5)** $M = \operatorname{ren}_{\mathsf{s}}(P)$이면 (3)에 의해 $\operatorname{FV}(M) = \{n + 1 : n \in \operatorname{FV}(P)\}$이므로 $0 \notin \operatorname{FV}(M)$이고 $\operatorname{FV}(\lambda M) = \operatorname{FV}(P)$이다. 또 이름 바꾸기와 동시 대입의 (4)에 의해 $|P| = |M|$이고, 합성의 (7)에 의해 $M[N] = P$이며, 합성의 (8)에 의해 $P$는 하나뿐이다.

거꾸로 $0 \notin \operatorname{FV}(M)$이라 하자. $\pi(0) = 0$, $\pi(n + 1) = n$인 이름 바꾸기 $\pi$에 대하여 $P = \operatorname{ren}_\pi(M)$으로 둔다. 합성의 (2)에 의해 $\operatorname{ren}_{\mathsf{s}}(P) = \operatorname{ren}_{\mathsf{s} \circ \pi}(M)$이고, $\operatorname{FV}(M)$의 원소는 $1$ 이상이므로 그 위에서 $\mathsf{s}(\pi(n)) = n$이다. (2)와 합성의 (1)에 의해 $\operatorname{ren}_{\mathsf{s}}(P) = M$이다.
:::

## 예시와 반례

:::example[자유 변수의 계산]
$\operatorname{FV}(v_0 v_2) = \{0, 2\}$이고 $\operatorname{FV}(\lambda(v_0v_2)) = \{1\}$이며 $\operatorname{FV}(\lambda\lambda(v_0v_2)) = \{0\}$, $\operatorname{FV}(\lambda\lambda\lambda(v_0v_2)) = \emptyset$입니다. $\lambda$를 하나 씌울 때마다 번호가 하나씩 내려가고 $0$이던 것은 사라집니다. 마지막 항은 닫힌 항입니다.
:::

:::example[대입한 항의 자유 변수]
$M = \lambda v_0$이면 $0 \notin \operatorname{FV}(M) = \emptyset$이므로 모든 $N$에서 $\operatorname{FV}(M[N]) = \emptyset$입니다. $M = v_0v_3$, $N = v_5$이면 $M[N] = v_5v_2$이고 $\operatorname{FV}(M[N]) = \{2, 5\}$입니다. $\operatorname{FV}(\lambda M) = \{2\}$와 $\operatorname{FV}(N) = \{5\}$의 합집합입니다.
:::

:::counterexample[대입으로 자유 변수가 사라지면 포함이 등호가 아니다]
$M = v_1$, $N = v_7$이면 $(\lambda M)N = (\lambda v_1)v_7$의 자유 변수는 $\{0, 7\}$이지만 $M[N] = v_0$의 자유 변수는 $\{0\}$입니다. (3)의 $\operatorname{FV}(M[N]) \subseteq \operatorname{FV}((\lambda M)N)$은 등식이 아닐 수 있습니다.
:::

:::counterexample[항에 나오는 변수가 모두 자유 변수는 아니다]
$\lambda v_0$에는 변수의 기호 $(7, 0)$이 나오지만 자유 변수가 없습니다. 거꾸로 $\lambda v_1$의 자유 변수는 $v_0$인데 기호열 $\lambda v_1$에 $(7, 0)$은 나오지 않습니다. 자유 변수의 번호는 항 바깥에서 센 것이어서 기호열에 적힌 번호와 다를 수 있습니다.
:::

## 확인 질문

:::check[$\lambda M$이 닫힌 항이면 $M$도 닫힌 항인가?]
아닙니다. $\lambda v_0$은 닫힌 항이지만 $v_0$은 닫힌 항이 아닙니다. (4)에 의해 $\operatorname{FV}(M) \subseteq \{0\}$까지만 말할 수 있습니다.
:::

:::check[$0 \notin \operatorname{FV}(M)$이면 $M[N]$은 $M$과 같은가?]
일반적으로 다릅니다. $M = v_1$이면 $M[N] = v_0$입니다. $N$은 쓰이지 않지만 나머지 번호가 하나씩 내려갑니다. (5)의 $M[N] = P$에서 $M = \operatorname{ren}_{\mathsf{s}}(P)$입니다. $M$이 닫힌 항이면 $M[N] = M$입니다.
:::
