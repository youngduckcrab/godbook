---
title: 람다 항
title_en: Lambda Term
aliases: [람다 계산의 항, 드브라윈 항, 드브라윈 지표, 적용, 추상화, 순수한 항, lambda term, de Bruijn term, de Bruijn index, application, abstraction, pure lambda term]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 변수와 상수에서 출발해, 두 항을 잇는 적용과 항 앞에 λ 를 붙이는 추상화로 만든 기호열을 람다 항이라 한다. 묶인 변수의 자리는 이름 대신 몇 겹 바깥의 λ 인지를 세는 수(드브라윈 지표)로 적는다. 항이 한 가지로만 읽힌다는 것과 항 위의 재귀, 길이, 항 전체가 가산 무한이라는 것, 모든 항이 머리에 인수를 차례로 적용한 꼴이라는 것을 보인다.
requires: [string-of-symbols, closure-under-operations, recursion-on-uniquely-readable-closure, propositional-formula, strings-over-countable-alphabet-are-countable, operations-on-countable-sets, countably-infinite-set, subset-of-finite-set, finite-set, natural-numbers-are-infinite, strong-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "2.1절 Syntax, 첫 두 Definition 과 그 뒤의 문단, p.11–12, Convention, p.12–13"
    checked: original
    note: "출처는 변수, (MN), (λx.M) 으로 닫힌 가장 작은 기호열의 집합으로 항을 정하고, 괄호가 있어 모든 항이 변수, 적용, 추상화 가운데 정확히 한 꼴로 나뉜다고 적는다. 이 항목은 괄호 대신 적용 기호 @ 를 앞에 쓰고, 묶는 변수의 이름을 적지 않으며, 상수를 더 둔다. 첫 확인 질문의 항은 출처가 항의 예로 드는 (λf.(λx.(f (f x)))) (p.12)를 드브라윈 지표로 적은 것이다."
  - ref: open-logic-project-text
    loc: "Terms 절, Definition defn:term, content/lambda-calculus/syntax/terms.tex:17–27; Unique Readability 절, Proposition prop:unq 와 그 앞의 보조정리들, content/lambda-calculus/syntax/unique-readability.tex:18–96; The De Bruijn Index 절, 첫 Definition, content/lambda-calculus/syntax/de-bruijn.tex:31–38; The Syntax of the Lambda Calculus 절, content/lambda-calculus/introduction/syntax.tex:12–28"
    checked: original
    note: "de-bruijn.tex 의 정의는 자연수, PQ, λN 으로 드브라윈 항을 정한다. 이 항목의 정의가 그것에 상수를 더한 것이다. introduction/syntax.tex 는 이름 있는 항을 상수까지 넣어 정하고 상수가 없는 체계를 pure 라 부른다. 유일한 읽기의 증명은 다르다. 출처는 이름 있는 항에서 괄호를 보고 증명하고, 항의 진앞부분은 항이 아니라는 보조정리를 연습문제로 둔다. 이 항목은 기호마다 준 무게로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
기호열, 길이, 늘어놓아 쓰기 $\langle \dots \rangle$, 이어 붙이기와 그 줄임 표기, "나온다"는 [[string-of-symbols|기호열]]의 것이고, 연산의 족에 대한 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. $0$ 이상인 정수를 이 강의에서 **수**라 하고, 수 전체의 집합을 $\mathbb{Z}_{\ge 0}$으로 쓴다.

**기호.** 이 강의의 기호도 [[propositional-formula|명제 논리식]]의 알파벳 $\Sigma = \mathbb{Z} \times \mathbb{Z}$의 원소이다. $\lambda = (6, 0)$, $@ = (6, 1)$로 둔다. 수 $n$마다 길이가 $1$인 기호열
$$
v_n = \langle (7, n) \rangle, \quad \mathsf{c}_n = \langle (8, n) \rangle
$$
을 정하고, $v_n$을 **변수**(variable), $\mathsf{c}_n$을 **상수**(constant)라 한다. 변수와 상수를 **원자 항**이라 한다.

**람다 항.** $X = \Sigma^*$ 위의 연산의 족을 이름표의 집합 $\{@, \lambda\}$와
$$
\begin{gathered}
n_@ = 2, \quad o_@(\langle M, N \rangle) = @ M N, \\
n_\lambda = 1, \quad o_\lambda(\langle M \rangle) = \lambda M
\end{gathered}
$$
으로 정한다($M, N \in \Sigma^*$). 원자 항 전체의 집합의 이 연산들에 대한 닫힘을 $\Lambda$로 쓰고, 그 원소를 **람다 항**(lambda term), 줄여서 **항**이라 한다. $@MN$을 $M$을 $N$에 **적용**(application)한 항, $\lambda M$을 **추상화**(abstraction)라 한다. 이렇게 묶는 변수의 이름을 적지 않는 항을 드브라윈 항이라고도 한다.

**적는 방법.** 화면에서는 $@MN$을 $(MN)$으로 적고 가장 바깥의 괄호를 생략한다. 적용은 왼쪽부터 묶어 $MNP$는 $(MN)P$이다. 추상화가 적용의 왼쪽이나 오른쪽에 올 때와 적용을 추상화할 때는 $(\lambda M)N$, $M(\lambda N)$, $\lambda(MN)$처럼 반드시 괄호를 친다. $\lambda \lambda M$은 $\lambda(\lambda M)$이다. 이 괄호는 $\Sigma$의 기호가 아니다. 항 $M$과 $\Lambda$ 위의 기호열 $\vec{N} = \langle N_1, \dots, N_k \rangle$에 대하여 $M \vec{N} = M N_1 \cdots N_k$는 $M$을 $N_1, \dots, N_k$에 차례로 적용한 항이다. 곧 $k = 0$이면 $M$이고, $M(\vec{N} \frown \langle P \rangle) = (M \vec{N})P$이다.

**순수한 항.** 상수의 기호 $(8, n)$이 하나도 나오지 않는 항을 **순수한 항**(pure term)이라 하고 그 전체의 집합을 $\Lambda_0$으로 쓴다.

다음이 성립한다. 아래에서 $M$, $M'$, $N$, $N'$은 항이고 $|M|$은 기호열 $M$의 길이이다.

1. (항에 대한 귀납) $v_n$, $\mathsf{c}_n$, $MN$, $\lambda M$은 항이다. $\Lambda$의 부분집합 $T$가 원자 항을 모두 원소로 갖고, $M, N \in T$이면 $MN \in T$이고, $M \in T$이면 $\lambda M \in T$이면, $T = \Lambda$이다.
2. (유일한 읽기) 모든 항은 변수, 상수, 적용, 추상화 가운데 정확히 하나이다. 또 $v_n = v_m$이면 $n = m$이고, $\mathsf{c}_n = \mathsf{c}_m$이면 $n = m$이며, $MN = M'N'$이면 $M = M'$이고 $N = N'$이며, $\lambda M = \lambda M'$이면 $M = M'$이다.
3. (항 위의 재귀) $Y$가 집합이고, 함수 $h, h' : \mathbb{Z}_{\ge 0} \to Y$와 $G : (\Lambda \times Y) \times (\Lambda \times Y) \to Y$와 $G' : \Lambda \times Y \to Y$가 주어지면, 함수 $F : \Lambda \to Y$로서 모든 수 $n$과 항 $M$, $N$에서
   $$
   \begin{gathered}
   F(v_n) = h(n), \quad F(\mathsf{c}_n) = h'(n), \\
   F(MN) = G(p, q), \\
   p = (M, F(M)), \\
   q = (N, F(N)), \\
   F(\lambda M) = G'(M, F(M))
   \end{gathered}
   $$
   인 것이 정확히 하나 있다.
4. (길이) $|v_n| = |\mathsf{c}_n| = 1$, $|MN| = 1 + |M| + |N|$, $|\lambda M| = 1 + |M|$이다. 특히 모든 항의 길이는 $1$ 이상이고, $M$과 $N$은 $MN$보다 짧고 $M$은 $\lambda M$보다 짧다.
5. (개수) $\Lambda$와 $\Lambda_0$은 가산 무한이다.
6. (순수한 항) $v_n$은 순수한 항이고 $\mathsf{c}_n$은 순수한 항이 아니다. $MN$이 순수한 항인 것은 정확히 $M$과 $N$이 둘 다 순수한 항일 때이고, $\lambda M$이 순수한 항인 것은 정확히 $M$이 순수한 항일 때이다. $T \subseteq \Lambda_0$이 변수를 모두 원소로 갖고 적용과 추상화에 대해 닫혀 있으면 $T = \Lambda_0$이다.
7. (머리와 인수) 모든 항 $M$은 적용이 아닌 항 $H$와 $\Lambda$ 위의 기호열 $\vec{N}$으로
   $$M = H \vec{N} = H N_1 \cdots N_k$$
   의 꼴($k \ge 0$)로 쓰이고, 그런 $(H, \vec{N})$은 하나뿐이다. $H$를 $M$의 **머리**(head), $N_1, \dots, N_k$를 $M$의 **인수**라 한다. $|H| \le |M|$이고 $|N_i| < |M|$이다. $M$이 적용인 것은 정확히 $k \ge 1$일 때이다.
:::

:::english
Strings, length, listings $\langle \dots \rangle$, concatenation with its abbreviations, and "occurs" are as in "string of symbols", and the closure under a family of operations is as in (7) of "smallest subset closed under rules". In this course an integer $\ge 0$ is called a **number**, and the set of all numbers is written $\mathbb{Z}_{\ge 0}$.

**Symbols.** The symbols of this course are also elements of the alphabet $\Sigma = \mathbb{Z} \times \mathbb{Z}$ of "propositional formula". Put $\lambda = (6, 0)$ and $@ = (6, 1)$. For each number $n$ we have the strings of length $1$
$$
v_n = \langle (7, n) \rangle, \quad \mathsf{c}_n = \langle (8, n) \rangle ;
$$
$v_n$ is called a **variable** and $\mathsf{c}_n$ a **constant**. Variables and constants are called **atomic terms**.

**Lambda terms.** Define a family of operations on $X = \Sigma^*$ with the set of labels $\{@, \lambda\}$ by
$$
\begin{gathered}
n_@ = 2, \quad o_@(\langle M, N \rangle) = @ M N, \\
n_\lambda = 1, \quad o_\lambda(\langle M \rangle) = \lambda M
\end{gathered}
$$
($M, N \in \Sigma^*$). The closure of the set of all atomic terms under these operations is written $\Lambda$, and its elements are called **lambda terms**, or **terms** for short. $@MN$ is called the **application** of $M$ to $N$, and $\lambda M$ is called an **abstraction**. Terms like these, in which the names of bound variables are not written, are also called de Bruijn terms.

**Ways of writing.** On the screen $@MN$ is written $(MN)$, and outermost parentheses are omitted. Application associates to the left, so $MNP$ is $(MN)P$. When an abstraction stands on the left or right of an application, and when an application is abstracted, parentheses are always written, as in $(\lambda M)N$, $M(\lambda N)$, $\lambda(MN)$. $\lambda\lambda M$ is $\lambda(\lambda M)$. These parentheses are not symbols of $\Sigma$. For a term $M$ and a string $\vec{N} = \langle N_1, \dots, N_k \rangle$ over $\Lambda$, $M\vec{N} = M N_1 \cdots N_k$ is the term obtained by applying $M$ to $N_1, \dots, N_k$ in turn; that is, it is $M$ if $k = 0$, and $M(\vec{N} \frown \langle P \rangle) = (M\vec{N})P$.

**Pure terms.** A term in which no constant symbol $(8, n)$ occurs is called a **pure term**, and the set of all pure terms is written $\Lambda_0$.

The following hold, where $M$, $M'$, $N$, $N'$ are terms and $|M|$ is the length of the string $M$.

1. (Induction on terms) $v_n$, $\mathsf{c}_n$, $MN$, $\lambda M$ are terms. If a subset $T$ of $\Lambda$ contains all atomic terms, if $M, N \in T$ implies $MN \in T$, and if $M \in T$ implies $\lambda M \in T$, then $T = \Lambda$.
2. (Unique readability) Every term is exactly one of a variable, a constant, an application, an abstraction. Moreover $v_n = v_m$ implies $n = m$, $\mathsf{c}_n = \mathsf{c}_m$ implies $n = m$, $MN = M'N'$ implies $M = M'$ and $N = N'$, and $\lambda M = \lambda M'$ implies $M = M'$.
3. (Recursion on terms) If $Y$ is a set and functions $h, h' : \mathbb{Z}_{\ge 0} \to Y$, $G : (\Lambda \times Y) \times (\Lambda \times Y) \to Y$ and $G' : \Lambda \times Y \to Y$ are given, there is exactly one function $F : \Lambda \to Y$ such that for all numbers $n$ and terms $M$, $N$
   $$
   \begin{gathered}
   F(v_n) = h(n), \quad F(\mathsf{c}_n) = h'(n), \\
   F(MN) = G(p, q), \\
   p = (M, F(M)), \\
   q = (N, F(N)), \\
   F(\lambda M) = G'(M, F(M)).
   \end{gathered}
   $$
4. (Length) $|v_n| = |\mathsf{c}_n| = 1$, $|MN| = 1 + |M| + |N|$, $|\lambda M| = 1 + |M|$. In particular every term has length at least $1$, $M$ and $N$ are shorter than $MN$, and $M$ is shorter than $\lambda M$.
5. (Cardinality) $\Lambda$ and $\Lambda_0$ are countably infinite.
6. (Pure terms) $v_n$ is a pure term and $\mathsf{c}_n$ is not. $MN$ is a pure term exactly when both $M$ and $N$ are, and $\lambda M$ is a pure term exactly when $M$ is. If $T \subseteq \Lambda_0$ contains all variables and is closed under application and abstraction, then $T = \Lambda_0$.
7. (Head and arguments) Every term $M$ can be written as
   $$M = H \vec{N} = H N_1 \cdots N_k$$
   with $k \ge 0$, a term $H$ that is not an application and a string $\vec{N}$ over $\Lambda$, and such a pair $(H, \vec{N})$ is unique. $H$ is called the **head** of $M$ and $N_1, \dots, N_k$ the **arguments** of $M$. We have $|H| \le |M|$ and $|N_i| < |M|$. $M$ is an application exactly when $k \ge 1$.
:::

## 직관

함수 $f(x) = x$와 $f(y) = y$는 같은 함수입니다. 인수의 이름은 "몇 번째 괄호의 어느 자리"를 가리키는 도구일 뿐입니다. 그래서 이름을 지우고, 변수가 가리키는 $\lambda$가 몇 겹 바깥에 있는지를 수로 적을 수 있습니다. 가장 가까운 $\lambda$를 가리키면 $v_0$, 그 바깥의 것이면 $v_1$입니다. 책에서 $\lambda x.\lambda y.x$로 적는 항은 $\lambda\lambda v_1$이고, $\lambda x.\lambda y.y$는 $\lambda\lambda v_0$입니다. 이 수를 드브라윈 지표라 합니다.

감싸고 있는 $\lambda$의 수보다 지표가 크거나 같으면 그 변수는 항 바깥을 가리킵니다. $\lambda v_1$의 $v_1$은 $\lambda$를 하나 넘어 바깥의 $0$번 변수를 가리킵니다. 그래서 같은 바깥 변수라도 $\lambda$ 안으로 들어가면 번호가 하나 커집니다. 아파트 엘리베이터에서 "두 층 위"라고 말할 때 지금 몇 층에 있는지에 따라 가리키는 층이 달라지는 것과 같습니다.

상수는 줄어들지도 묶이지도 않는 이름입니다. 새로운 기본 연산이 필요할 때 항의 정의를 다시 하지 않으려고 처음부터 둡니다. 상수가 없는 보통의 람다 계산은 순수한 항만 보면 됩니다.

적용 기호 $@$를 앞에 두는 까닭은 [[propositional-formula|명제 논리식]]의 폴란드 표기와 같습니다. 괄호 없이도 읽는 방법이 하나로 정해집니다. (7)은 항을 다른 눈으로 읽는 방법입니다. $((HN_1)N_2)N_3$을 "머리 $H$에 인수 셋을 준 것"으로 봅니다.

## 성질의 증명

:::proof
기호열에 관한 사실은 [[string-of-symbols|기호열]]의 번호로, 닫힘에 관한 사실은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 번호로 인용한다. 닫힘의 (7)에 의해 "연산에 대해 닫혀 있다"는 것은 $M$, $N$이 들면 $@MN$과 $\lambda M$이 든다는 것이다.

**(1)** $v_n$, $\mathsf{c}_n$은 닫힘의 (1)에 의해, $MN$과 $\lambda M$은 닫힘의 (2)와 (7)에 의해 항이다. $T$는 원자 항을 모두 갖고 연산에 대해 닫혀 있으므로 닫힘의 (3)에 의해 $\Lambda \subseteq T$이다.

**(2)** 정의에 의해 $M$은 $B$의 원소(원자 항)이거나 항 $P$, $Q$의 $@PQ$이거나 항 $P$의 $\lambda P$이다(닫힘의 (5)). 첫째 기호는 변수이면 $(7, n)$, 상수이면 $(8, n)$, 적용이면 $@ = (6, 1)$, 추상화이면 $\lambda = (6, 0)$으로 서로 다르므로 네 꼴은 겹치지 않는다. $v_n = v_m$이면 $(7, n) = (7, m)$이므로 $n = m$이고, 상수도 같다. $\lambda M = \lambda M'$이면 기호열의 (3)(iv)의 소거에 의해 $M = M'$이다. 적용만 남았다.

기호의 무게를 $c(@) = 1$, 모든 수 $n$에서 $c((7, n)) = c((8, n)) = -1$, $\Sigma$의 나머지 원소에서 $0$으로 두고, $W : \Sigma^* \to \mathbb{Z}$를 기호열의 (8)의 $c$에 대한 무게라 하자.

*사실 가. 항 $M$의 무게는 $-1$이다.* 원자 항에서는 정의이다. $W(M) = W(N) = -1$이면 $W(@MN) = 1 - 1 - 1 = -1$이고 $W(\lambda M) = 0 - 1 = -1$이다. (1)을 쓴다.

*사실 나. 항의 진앞부분의 무게는 $0$ 이상이다.* 이 성질을 항에 대한 귀납법으로 보인다. 기호열의 (5)(i)에 의해 진앞부분은 앞부분이면서 전체와 다른 것이다.
- 원자 항은 길이가 $1$이므로 진앞부분은 $\varepsilon$뿐이고 무게는 $0$이다.
- $w$가 $\lambda M$의 진앞부분이면 기호열의 (5)(iv)에 의해 $w$는 $\varepsilon$이나 $\langle \lambda \rangle$이어서 무게가 $0$이거나, $M$의 앞부분 $u$로 $w = \lambda u$이다. 뒤의 경우 $u \ne M$이므로 귀납 가정에 의해 $W(w) = W(u) \ge 0$이다.
- $w$가 $@MN$의 진앞부분이라 하자. $w$가 $\varepsilon$이나 $\langle @ \rangle$이면 무게는 $0$이나 $1$이다. 그렇지 않으면 기호열의 (5)(iv)를 두 번 써서, $w = @u$이고 $u$는 $M$의 앞부분이거나, $w = @Mu'$이고 $u'$은 $N$의 앞부분이다. 앞의 경우 $u = M$이면 $W(w) = 1 - 1 = 0$이고, $u \ne M$이면 귀납 가정에 의해 $W(w) = 1 + W(u) \ge 1$이다. 뒤의 경우 $w \ne @MN$이므로 $u' \ne N$이고, $W(w) = 1 - 1 + W(u') \ge 0$이다.

이제 $@MN = @M'N'$이라 하자. 소거에 의해 $M \frown N = M' \frown N'$이고, 기호열의 (5)(iii)에 의해 $M$이 $M'$의 앞부분이거나 $M'$이 $M$의 앞부분이다. 앞의 경우 $M \ne M'$이면 $M$은 $M'$의 진앞부분이므로 사실 나에 의해 $W(M) \ge 0$인데, 이것은 사실 가의 $W(M) = -1$에 어긋난다. 뒤의 경우도 $M$과 $M'$을 바꾸어 같다. 따라서 $M = M'$이고, 소거에 의해 $N = N'$이다.

**(3)** 원자 항의 집합 $B$와 연산 $o_@$, $o_\lambda$에 대해 $\Lambda$가 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 뜻으로 유일하게 읽힌다는 것은 (2)이다. 곧 적용과 추상화는 원자 항이 아니고(조건 (a)), 적용과 추상화는 서로 다르며 성분이 하나로 정해진다(조건 (b)). 그 정리의 $h$를 $v_n$에서 $h(n)$, $\mathsf{c}_n$에서 $h'(n)$으로 둔다. (2)에 의해 $n$은 원자 항에서 하나로 정해진다. 그 정리의 $G$는 $\Sigma^* \times Y$ 위의 기호열 $u$에서 정해져 있어야 하므로, $u = \langle (M, y), (N, z) \rangle$이고 $M$, $N$이 항이면 $G_@(u) = G((M, y), (N, z))$, $u = \langle (M, y) \rangle$이고 $M$이 항이면 $G_\lambda(u) = G'(M, y)$로 두고, 나머지 $u$에서는 값을 $h(0) \in Y$로 둔다. 재귀 정리가 주는 함수가 구하는 $F$이고, 재귀 정리의 (1)에 의해 하나뿐이다.

**(4)** 기호열의 (3)(i)에 의해 세 등식이 성립하고, 항에 대한 귀납법으로 길이는 $1$ 이상이다. 나머지는 여기서 나온다.

**(5)** $\mathbb{Z}$는 가산이고 $\Sigma = \mathbb{Z} \times \mathbb{Z}$도 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (3), (6)) [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열은 가산]]의 (2)에 의해 $\Sigma^*$의 부분집합 $\Lambda$, $\Lambda_0$은 가산이다. $n \in \mathbb{N}$을 $v_n$으로 보내는 함수는 (2)에 의해 단사이고 값이 $\Lambda_0 \subseteq \Lambda$에 든다. $\Lambda$나 $\Lambda_0$이 유한집합이면 그 부분집합 $\{v_n : n \in \mathbb{N}\}$이 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, [[finite-set|유한집합]]의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 되어 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)에 어긋난다. 따라서 둘 다 무한집합이고, [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다.

**(6)** $v_n$에 나오는 기호는 $(7, n)$뿐이고 $\mathsf{c}_n$에는 $(8, n)$이 나온다. 기호열의 (6)에 의해 $@MN$에 나오는 기호는 $@$와 $M$이나 $N$에 나오는 기호이고, $\lambda M$에 나오는 기호는 $\lambda$와 $M$에 나오는 기호이다. $@$와 $\lambda$는 상수의 기호가 아니므로 둘째 문장이 나온다. 셋째 문장은 집합 $\{M \in \Lambda : M \in \Lambda_0 \text{이면 } M \in T\}$에 (1)을 쓰면 된다. $\mathsf{c}_n$은 순수한 항이 아니므로 이 집합의 원소이고, $MN$이 순수한 항이면 $M$, $N$도 순수한 항이므로 $T$에 들고 $MN \in T$이다. $\lambda M$도 같다.

**(7)** $M\vec{N}$은 기호열의 (7)의 재귀(처음 값 $M$, $\vec{N} \frown \langle P \rangle$에서 $(M\vec{N})P$)로 정해진다. $|M|$에 대한 [[strong-induction|강한 귀납법]]으로 있음과 하나뿐임을 함께 보인다.

$M$이 적용이 아니면 $H = M$, $k = 0$이 그런 꼴이다. $k \ge 1$이면 $H\vec{N}$은 적용이므로 $M$과 다르고, $k = 0$이면 $H = M$이다. 그래서 하나뿐이다.

$M = PQ$라 하자. (4)에 의해 $|P| < |M|$이므로 귀납 가정에 의해 $P = H\vec{N}'$이고 $H$는 적용이 아니며, $M = H(\vec{N}' \frown \langle Q \rangle)$이다. 거꾸로 $M = H_1 \vec{N}_1$이고 $H_1$이 적용이 아니면, $\vec{N}_1 = \varepsilon$일 때 $M = H_1$이 적용이 아니게 되므로 $\vec{N}_1 = \vec{N}_1' \frown \langle Q_1 \rangle$이고 $M = (H_1 \vec{N}_1')Q_1$이다. (2)에 의해 $H_1\vec{N}_1' = P$, $Q_1 = Q$이고, 귀납 가정에 의해 $H_1 = H$, $\vec{N}_1' = \vec{N}'$이다. 길이는 귀납 가정에 의해 $|H| \le |P| < |M|$, $\vec{N}'$의 항은 $|P|$보다 짧고 $|Q| < |M|$이다. 마지막 문장은 두 경우에서 보았다.
:::

## 예시와 반례

:::example[기호열로 풀어 쓴 항]
$\lambda(v_0 v_1)$은 기호열 $\langle \lambda, @, (7, 0), (7, 1) \rangle$이고 길이가 $4$입니다. $(\lambda v_0)v_1$은 $\langle @, \lambda, (7, 0), (7, 1) \rangle$이고 역시 길이가 $4$입니다. 나오는 기호는 같지만 순서가 다르고, 하나는 추상화, 하나는 적용입니다. 화면에서 괄호를 빼고 "$\lambda v_0 v_1$"이라고 적으면 어느 쪽인지 알 수 없으므로 그렇게 적지 않습니다.
:::

:::example[머리와 인수 읽기]
$(\lambda v_0)v_1(v_2 v_3)$은 $((\lambda v_0)v_1)(v_2v_3)$이므로 머리는 $\lambda v_0$이고 인수는 $v_1$, $v_2v_3$ 둘입니다. $v_2(v_1 v_0)$의 머리는 $v_2$이고 인수는 $v_1v_0$ 하나입니다. $\lambda(v_0v_1)$은 적용이 아니므로 자기 자신이 머리이고 인수가 없습니다.
:::

:::counterexample[적용 기호를 적지 않을 때 두 가지로 읽히는 기호열]
적용을 $@$ 없이 이어 붙이기 $M \frown N$으로 정했다고 해 봅시다. 그러면 기호열 $\langle (7, 0), (7, 1), (7, 2) \rangle$은 $v_0v_1$을 $v_2$에 적용한 것이기도 하고 $v_0$을 $v_1v_2$에 적용한 것이기도 합니다. (2)가 성립하지 않으므로 항 위의 함수를 재귀로 정할 수 없습니다. $@$를 쓰면 앞의 것은 $\langle @, @, (7, 0), (7, 1), (7, 2) \rangle$, 뒤의 것은 $\langle @, (7, 0), @, (7, 1), (7, 2) \rangle$로 갈립니다.
:::

## 확인 질문

:::check[$\lambda\lambda(v_1(v_1v_0))$의 길이는 얼마인가?]
$7$입니다. $|v_1v_0| = 1 + 1 + 1 = 3$이고 $|v_1(v_1v_0)| = 1 + 1 + 3 = 5$이며, $\lambda$가 둘 붙어 $7$입니다.
:::

:::check[두 항 $M$과 $N$으로 $MN = \lambda M$이 될 수 있는가?]
될 수 없습니다. 왼쪽은 적용이고 오른쪽은 추상화인데, (2)에 의해 어떤 항도 두 꼴이 함께 될 수 없습니다.
:::

:::check[$MN = N$인 항 $M$과 $N$이 있는가?]
없습니다. (4)에 의해 $|MN| = 1 + |M| + |N| > |N|$입니다. 기호열로서의 같음과, 줄여서 같아지는 것은 다른 이야기입니다.
:::
