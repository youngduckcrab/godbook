---
title: 람다 항의 부호
title_en: Codes of Lambda Terms
aliases: [람다 항의 괴델 수, 람다 항을 수로 옮기기, 대입의 부호 함수, Gödel numbering of lambda terms, arithmetization of lambda terms, coding lambda terms by numbers]
kind: definition
field: logic-foundations
msc: ["03B40", "03D20"]
level: undergrad
summary: 람다 항마다 수 하나를 부호로 주되 부분의 부호가 전체의 부호보다 작게 한다. 그러면 람다 항인지, 닫힌 항인지 가리는 일과 대입, 처치 숫자를 만드는 일, 항에 숫자들을 적용하는 일이 모두 부호 위의 원시 재귀 함수가 된다.
requires: [lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, church-numerals, lambda-definable-function, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, pairing-on-nonnegative-integers, code-of-finite-sequence, course-of-values-recursion, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "λ-definable Functions are Recursive 절, content/lambda-calculus/lambda-definability/lambda-definable-recursive.tex:21–44; λ-definable Functions are Computable 절, content/lambda-calculus/introduction/lambda-computable.tex:27–38"
    checked: original
    note: "출처는 항에 괴델 수를 주는 것과, 대입과 처치 숫자를 부호 위의 함수로 옮길 수 있다는 것을 개요로 말하며 소수의 거듭제곱을 쓰는 부호를 든다. 이 항목의 부호는 드브라윈 지표로 적은 항의 것이고, 원시 재귀성은 이 사이트의 짝짓기와 값의 경로 재귀로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수 $\mathsf{c}_n$, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, 순수한 항의 집합 $\Lambda_0$은 람다 항 항목의 것이고, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, 처치 숫자 $\overline{n}$은 [[church-numerals|처치 숫자]]의 것, $M\,\overline{\vec{x}}$는 [[lambda-definable-function|λ-정의 가능한 함수]]의 것이다. $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것, $k$자리 함수와 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것, 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. $\langle a \rangle \frown \vec{x}$는 기호열을 이어 붙인 것이다. $M$, $N$은 항이고 $a$, $b$, $k$, $n$은 수이다.

**부호.** 두 원시 재귀 함수
$$
\begin{aligned}
\operatorname{ap}(a, b) &= \operatorname{pair}(1, \operatorname{pair}(a, b)), \\
\operatorname{la}(a) &= \operatorname{pair}(2, a)
\end{aligned}
$$
을 정하고, 항 $M$의 **부호**(code) $\#M$을 다음 등식으로 정한다.
$$
\begin{gathered}
\#v_n = \operatorname{pair}(0, n), \\
\#\mathsf{c}_n = \operatorname{pair}(3, n), \\
\#(MN) = \operatorname{ap}(\#M, \#N), \\
\#(\lambda M) = \operatorname{la}(\#M)
\end{gathered}
$$
항의 집합 $\mathcal{A} \subseteq \Lambda$에 대하여 $\#\mathcal{A} = \{\#M : M \in \mathcal{A}\}$로 쓴다. 이 강의에서 $\#$은 원소의 개수를 뜻하지 않는다.

**원시 재귀 집합.** 수의 집합 $A \subseteq \mathbb{Z}_{\ge 0}$이 **원시 재귀 집합**이라는 것은 $1$자리 관계 $\{\langle a \rangle : a \in A\}$가 원시 재귀 관계라는 것이다.

다음이 성립한다.

1. (하나뿐인 부호) $\#M = \#N$이면 $M = N$이다. $\#M$, $\#N$은 $\#(MN)$보다 작고 $\#M$은 $\#(\lambda M)$보다 작다.
2. (항인지, 닫힌 항인지) $\#\Lambda$, $\#\Lambda_0$, 닫힌 항 전체의 집합의 부호의 집합, 닫힌 순수한 항 전체의 집합의 부호의 집합은 원시 재귀 집합이다. $a = \#M$이고 $\operatorname{FV}(M)$의 모든 원소가 $k$보다 작은 항 $M$이 있는 $\langle k, a \rangle$ 전체는 원시 재귀인 $2$자리 관계이다.
3. (대입) 모든 항 $M$, $N$에서
   $$\operatorname{put}(\#M, \#N) = \#(M[N])$$
   인 $2$자리 원시 재귀 함수 $\operatorname{put}$이 있다.
4. (숫자의 부호) $n$에서 값이 $\#\overline{n}$인 $1$자리 함수 $\operatorname{ch}$는 원시 재귀 함수이고 $n \le \operatorname{ch}(n)$이다. 처치 숫자 전체의 집합의 부호의 집합은 원시 재귀 집합이고, 모든 $n$에서 $\operatorname{vl}(\operatorname{ch}(n)) = n$인 $1$자리 원시 재귀 함수 $\operatorname{vl}$이 있다.
5. (숫자를 적용한 항) $\#(M\,\overline{n}) = \operatorname{ap}(\#M, \operatorname{ch}(n))$이고, 부호 $\#M$의 처치 숫자 $\overline{\#M}$의 부호는 $\operatorname{ch}(\#M)$이다. $k$마다, 모든 항 $M$과 길이 $k$인 모든 $\vec{x}$에서
   $$\operatorname{inp}_k(\langle \#M \rangle \frown \vec{x}) = \#(M\,\overline{\vec{x}})$$
   인 $(k+1)$자리 원시 재귀 함수 $\operatorname{inp}_k$가 있다.

(3)–(5)의 $\operatorname{put}$, $\operatorname{vl}$, $\operatorname{inp}_k$로는 아래 증명에서 만드는 함수를 고정한다.
:::

:::english
Numbers, variables $v_n$, constants $\mathsf{c}_n$, lambda terms and their set $\Lambda$, and the set $\Lambda_0$ of pure terms are as in "lambda term"; $M[N]$ is as in "renaming and simultaneous substitution"; $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; the Church numeral $\overline{n}$ is as in "Church numerals"; $M\,\overline{\vec{x}}$ is as in "lambda-definable function". $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$ are as in "pairing on nonnegative integers", $k$-place functions and primitive recursive functions as in "primitive recursive function", and primitive recursive relations as in "primitive recursive relation". $\langle a \rangle \frown \vec{x}$ is the concatenation of strings. $M$, $N$ are terms and $a$, $b$, $k$, $n$ are numbers.

**Codes.** Define two primitive recursive functions
$$
\begin{aligned}
\operatorname{ap}(a, b) &= \operatorname{pair}(1, \operatorname{pair}(a, b)), \\
\operatorname{la}(a) &= \operatorname{pair}(2, a),
\end{aligned}
$$
and define the **code** $\#M$ of a term $M$ by the equations
$$
\begin{gathered}
\#v_n = \operatorname{pair}(0, n), \\
\#\mathsf{c}_n = \operatorname{pair}(3, n), \\
\#(MN) = \operatorname{ap}(\#M, \#N), \\
\#(\lambda M) = \operatorname{la}(\#M).
\end{gathered}
$$
For a set of terms $\mathcal{A} \subseteq \Lambda$ we write $\#\mathcal{A} = \{\#M : M \in \mathcal{A}\}$. In this course $\#$ does not mean the number of elements.

**Primitive recursive sets.** A set of numbers $A \subseteq \mathbb{Z}_{\ge 0}$ is called a **primitive recursive set** if the $1$-place relation $\{\langle a \rangle : a \in A\}$ is a primitive recursive relation.

The following hold.

1. (Codes are unique) If $\#M = \#N$, then $M = N$. $\#M$ and $\#N$ are less than $\#(MN)$, and $\#M$ is less than $\#(\lambda M)$.
2. (Being a term, being closed) $\#\Lambda$, $\#\Lambda_0$, the set of codes of closed terms and the set of codes of closed pure terms are primitive recursive sets. The set of all $\langle k, a \rangle$ for which there is a term $M$ with $a = \#M$ and every element of $\operatorname{FV}(M)$ less than $k$ is a primitive recursive $2$-place relation.
3. (Substitution) There is a $2$-place primitive recursive function $\operatorname{put}$ with
   $$\operatorname{put}(\#M, \#N) = \#(M[N])$$
   for all terms $M$, $N$.
4. (Codes of numerals) The $1$-place function $\operatorname{ch}$ whose value at $n$ is $\#\overline{n}$ is primitive recursive, and $n \le \operatorname{ch}(n)$. The set of codes of Church numerals is a primitive recursive set, and there is a $1$-place primitive recursive function $\operatorname{vl}$ with $\operatorname{vl}(\operatorname{ch}(n)) = n$ for all $n$.
5. (Terms applied to numerals) $\#(M\,\overline{n}) = \operatorname{ap}(\#M, \operatorname{ch}(n))$, and the code of the Church numeral $\overline{\#M}$ of the code $\#M$ is $\operatorname{ch}(\#M)$. For every $k$ there is a $(k+1)$-place primitive recursive function $\operatorname{inp}_k$ with
   $$\operatorname{inp}_k(\langle \#M \rangle \frown \vec{x}) = \#(M\,\overline{\vec{x}})$$
   for all terms $M$ and all $\vec{x}$ of length $k$.

From now on $\operatorname{put}$, $\operatorname{vl}$, $\operatorname{inp}_k$ in (3)–(5) denote the functions built in the proof below.
:::

## 직관

계산 가능한 함수는 수를 받아 수를 냅니다. 람다 항에 대한 일을 계산할 수 있느냐고 물으려면 먼저 항을 수로 적어야 합니다. 부호는 항의 주민번호 같은 것입니다. 번호만 보고도 항이 변수인지, 적용인지, 추상화인지, 그 성분의 번호가 무엇인지 읽어 낼 수 있게 짭니다. $\operatorname{left}$가 종류를, $\operatorname{right}$가 나머지를 줍니다.

중요한 것은 성분의 부호가 전체의 부호보다 작다는 점입니다. 그래서 "성분에서의 답으로 전체의 답을 정하는" 재귀가 수 위에서는 "더 작은 수에서의 답으로 지금 수의 답을 정하는" 값의 경로 재귀가 됩니다.

대입에는 어려움이 하나 있습니다. $\lambda$ 안으로 들어갈 때마다 몇 겹 안에 있는지가 바뀌고, 그에 따라 변수의 번호를 읽는 법도 바뀝니다. 그래서 답은 부호만이 아니라 겹의 수에도 달려 있습니다. 겹의 수 $j$와 부호 $a$를 짝 $\operatorname{pair}(j, a)$로 묶으면 한 수에 대한 재귀가 됩니다. 이때 $\lambda$ 안으로 들어가면 $j$는 커지고 부호는 작아지는데, 짝이 그래도 작아지는지가 문제입니다. $\operatorname{la}$를 종류 번호 $2$로 정해 두면 부호가 여덟 배쯤 줄고 짝은 $j$가 하나 커질 때 두 배쯤 커질 뿐이라서 작아집니다.

## 왜 성립하는가

:::remark[(1)–(5)의 증명]
짝짓기의 진술을 "짝짓기의 (3)", [[course-of-values-recursion|값의 경로 재귀]]의 진술을 "경로의 (2)", [[composition-of-substitutions|대입의 합성 법칙]]의 진술을 "합성의 (9)"처럼 인용한다. $\#$은 람다 항의 (3)에 의해 정확히 하나 정해지는 함수이다. 짝짓기의 (1)에 의해
$$
\begin{gathered}
\operatorname{pair}(0, n) = 2n, \\
\operatorname{pair}(1, m) = 4m + 1, \\
\operatorname{la}(a) = 8a + 3, \\
\operatorname{pair}(3, n) = 16n + 7
\end{gathered}
$$
이다. 짝짓기의 (4)에 의해 $\operatorname{ap}$와 $\operatorname{la}$는 원시 재귀 함수이다. $a$의 **종류**를 $\operatorname{left}(a)$라 하자. 종류가 $1$이면 $a = \operatorname{ap}(a_1, a_2)$인 $a_1 = \operatorname{left}(\operatorname{right}(a))$, $a_2 = \operatorname{right}(\operatorname{right}(a))$가 있고, 종류가 $2$이면 $a = \operatorname{la}(a_1')$인 $a_1' = \operatorname{right}(a)$가 있다. 이 글자들을 아래에서 이 뜻으로 쓴다. 짝짓기의 (3)에 의해 $a_1$과 $a_2$는 $\operatorname{right}(a)$ 이하이고 위의 식에 의해 $\operatorname{right}(a) < a$이므로, 어느 경우에나 성분은 $a$보다 작다.

**(1)** 크기는 방금 보았다. $\#M = \#N$이면 $M = N$이라는 것을 $M$에 대한 귀납으로 보인다. 종류가 같으므로 $M$과 $N$은 함께 변수이거나 상수이거나 적용이거나 추상화이고, 짝짓기의 (2)에 의해 번호나 성분의 부호가 서로 같다. 성분에는 귀납 가정을 쓴다.

**(2)** 값의 경로 재귀에서 $y$에서의 답을 정할 때 $z < y$인 $z$에서의 답은 경로의 (1)의 (ii)에 의해 값의 경로의 $z + 1$번째 성분으로 읽는다. [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 이 성분은 원시 재귀 함수로 읽히므로, 아래에서는 "더 작은 수에서의 답"을 그대로 쓴다. 원시 재귀 관계의 (1)–(3), (5)를 되풀이해 쓴다는 말은 줄인다.

$1$자리 관계 $R$을 경로의 (4)로 다음과 같이 정한다. $R(a)$인 것은 정확히 종류가 $0$이거나 $3$일 때, 종류가 $1$이고 $R(a_1)$과 $R(a_2)$일 때, 또는 종류가 $2$이고 $R(a_1')$일 때이다. $R$은 원시 재귀 관계이다. 모든 항 $M$에서 $R(\#M)$이라는 것은 $M$에 대한 귀납으로, $R(a)$이면 $a \in \#\Lambda$라는 것은 $a$에 대한 [[mathematical-induction|강한 귀납법]]으로 나온다. 따라서 $\#\Lambda$는 원시 재귀 집합이다. "종류가 $0$이거나 $3$"을 "종류가 $0$"으로 바꾸면 $\#\Lambda_0$이다.

$k$가 있는 관계는 $y = \operatorname{pair}(k, a)$에 대한 재귀로 정한다. $k = \operatorname{left}(y)$, $a = \operatorname{right}(y)$로 쓰고 $V(y)$인 것을 정확히 다음 가운데 하나일 때로 정한다.
- 종류가 $0$이고 $\operatorname{right}(a) < k$이다.
- 종류가 $1$이고 $V(\operatorname{pair}(k, a_1))$과 $V(\operatorname{pair}(k, a_2))$이다.
- 종류가 $2$이고 $V(\operatorname{pair}(k + 1, a_1'))$이다.
- 종류가 $3$이다.

부르는 수는 모두 $y$보다 작다. 종류가 $1$이면 $a_1, a_2 < a$이므로 짝짓기의 (3)의 (ii)에서 나온다. 종류가 $2$이면 $r = a_1'$로 쓸 때
$$
\begin{aligned}
\operatorname{pair}(k + 1, r) &= 2^k(4r + 2) - 1 \\
&< 2^k(16r + 7) - 1 \\
&= \operatorname{pair}(k, 8r + 3)
\end{aligned}
$$
이다. 이 부등식을 (★)로 부른다. 경로의 (4)에 의해 $V$는 원시 재귀 관계이다. $\operatorname{FV}(\lambda M)$의 원소가 모두 $k$보다 작은 것은 정확히 $\operatorname{FV}(M)$의 원소가 모두 $k + 1$보다 작을 때이다($0 < k + 1$이다). 그러므로 $V(\operatorname{pair}(k, a))$인 것은 정확히 $a = \#M$이고 $\operatorname{FV}(M)$의 원소가 모두 $k$보다 작은 $M$이 있을 때이다. 닫힌 항의 부호는 $k = 0$인 경우이고, 닫힌 순수한 항의 부호의 집합은 이것과 $\#\Lambda_0$의 교집합이다.

**(3)** 함수 셋을 차례로 만든다. $y = \operatorname{pair}(j, a)$에 대한 재귀에서는 $j = \operatorname{left}(y)$, $a = \operatorname{right}(y)$로 쓰고, 부르는 수가 $y$보다 작다는 것은 (2)와 같은 까닭, 특히 (★)이다.

(올리기) 경로의 (2)로 $1$자리 원시 재귀 함수 $\operatorname{up}$을 정한다. $\operatorname{up}(y)$는 종류가 $0$이고 $\operatorname{right}(a) \ge j$이면 $\operatorname{pair}(0, \operatorname{right}(a) + 1)$, 종류가 $1$이면 $b_1 = \operatorname{up}(\operatorname{pair}(j, a_1))$, $b_2 = \operatorname{up}(\operatorname{pair}(j, a_2))$로 $\operatorname{ap}(b_1, b_2)$, 종류가 $2$이면 $\operatorname{la}(\operatorname{up}(\operatorname{pair}(j + 1, a_1')))$, 나머지에서는 $a$이다. 그러면 모든 $j$와 $M$에서
$$\operatorname{up}(\operatorname{pair}(j, \#M)) = \#\operatorname{ren}_{\mathsf{s}{\uparrow}^j}(M)$$
이다. $M$에 대한 귀납이다. 변수 $v_r$에서는 합성의 (9)에 의해 $\mathsf{s}{\uparrow}^j(r)$이 $r < j$이면 $r$이고 $r \ge j$이면 $r + 1$이다. 추상화에서는 $\operatorname{ren}_{\mathsf{s}{\uparrow}^j}(\lambda M) = \lambda(\operatorname{ren}_{\mathsf{s}{\uparrow}^{j+1}}(M))$이다.

(여러 번 올리기) $\operatorname{sft}(b, 0) = b$, $\operatorname{sft}(b, j + 1) = \operatorname{up}(\operatorname{pair}(0, \operatorname{sft}(b, j)))$인 $2$자리 원시 재귀 함수 $\operatorname{sft}$를 정한다. $\mathsf{s}_j(n) = n + j$라 하면 $\mathsf{s} \circ \mathsf{s}_j = \mathsf{s}_{j+1}$이므로 합성의 (1), (2)와 $j$에 대한 귀납법에 의해 $\operatorname{sft}(\#N, j) = \#\operatorname{ren}_{\mathsf{s}_j}(N)$이다.

(넣기) 매개변수 $b$가 있는 경로의 (2)로 $2$자리 원시 재귀 함수 $\operatorname{ins}$를 정한다. $r = \operatorname{right}(a)$로 쓸 때 $\operatorname{ins}(b, y)$는 다음과 같다.
- 종류가 $0$이면, $r < j$일 때 $a$, $r = j$일 때 $\operatorname{sft}(b, j)$, $r > j$일 때 $\operatorname{pair}(0, r \mathbin{\dot{-}} 1)$이다($\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|잘린 뺄셈]]).
- 종류가 $1$이면 $b_1 = \operatorname{ins}(b, \operatorname{pair}(j, a_1))$, $b_2 = \operatorname{ins}(b, \operatorname{pair}(j, a_2))$로 $\operatorname{ap}(b_1, b_2)$이다.
- 종류가 $2$이면 $\operatorname{la}(\operatorname{ins}(b, \operatorname{pair}(j + 1, a_1')))$이다.
- 나머지에서는 $a$이다.

$\sigma = N \cdot v$라 하면 모든 $j$와 $M$에서
$$
\begin{aligned}
&\operatorname{ins}(\#N, \operatorname{pair}(j, \#M)) \\
&\quad = \#\operatorname{sub}_{\sigma{\uparrow}^j}(M)
\end{aligned}
$$
이다. $M$에 대한 귀납이다. 변수 $v_r$에서는 합성의 (9)를 쓴다. $r < j$이면 $\sigma{\uparrow}^j(r) = v_r$이다. $r = j$이면 $\sigma{\uparrow}^j(j) = \operatorname{ren}_{\mathsf{s}_j}(N)$이다. $r = j + n + 1$이면 $\sigma{\uparrow}^j(r) = \operatorname{ren}_{\mathsf{s}_j}(v_n) = v_{n+j} = v_{r-1}$이다. 상수는 바뀌지 않고, 적용은 성분에서 나오며, 추상화에서는 $\operatorname{sub}_{\sigma{\uparrow}^j}(\lambda M) = \lambda(\operatorname{sub}_{\sigma{\uparrow}^{j+1}}(M))$이다. $\operatorname{put}(a, b) = \operatorname{ins}(b, \operatorname{pair}(0, a))$로 두면 $j = 0$인 경우이다.

**(4)** $\tau(0) = \#v_0$, $\tau(n + 1) = \operatorname{ap}(\#v_1, \tau(n))$인 원시 재귀 함수 $\tau$는 $n$에서 값이 $\#(v_1^{\,n}v_0)$이고, $\operatorname{ch}(n) = \operatorname{la}(\operatorname{la}(\tau(n)))$이다. 성분의 부호가 더 작으므로 $\tau(n) < \tau(n + 1)$이고 $n \le \tau(n) < \operatorname{ch}(n)$이다. 그러므로 $a$가 처치 숫자의 부호인 것은 정확히 $\exists n \le a\, (\operatorname{ch}(n) = a)$일 때이고, 이것은 원시 재귀 관계이다. $\operatorname{vl}(a) = \mu n \le a\, [\operatorname{ch}(n) = a]$로 두면 [[bounded-minimization|유계 최소화]]의 (3)에 의해 원시 재귀 함수이다. (1)과 처치 숫자의 (2)에 의해 $\operatorname{ch}(n) = \operatorname{ch}(n')$이면 $n = n'$이므로 $\operatorname{vl}(\operatorname{ch}(n)) = n$이다.

**(5)** 앞의 두 등식은 정의이다. $\operatorname{inp}_0(a) = a$로 두고 길이 $k$인 $\vec{x}$와 수 $n$에서
$$
\begin{aligned}
&\operatorname{inp}_{k+1}(\langle a \rangle \frown \vec{x} \frown \langle n \rangle) \\
&\quad = \operatorname{ap}\bigl(\operatorname{inp}_k(\langle a \rangle \frown \vec{x}), \operatorname{ch}(n)\bigr)
\end{aligned}
$$
으로 둔다. 원시 재귀 함수의 합성이고, $k$에 대한 귀납법에 의해 주어진 등식이 성립한다.
:::

## 예시와 반례

:::example[작은 항의 부호]
$\#v_0 = 0$이고 $\#\mathsf{I} = \operatorname{la}(0) = 3$입니다. $\#v_1 = 2$이므로 $\#\mathsf{K} = \operatorname{la}(\operatorname{la}(2)) = \operatorname{la}(19) = 155$이고, $\#\overline{0} = \operatorname{la}(\operatorname{la}(0)) = \operatorname{la}(3) = 27$입니다. $\#(\mathsf{I}\mathsf{I}) = \operatorname{ap}(3, 3)$은 $\operatorname{pair}(3, 3) = 8 \cdot 7 - 1 = 55$에서 $4 \cdot 55 + 1 = 221$입니다.
:::

:::example[숫자의 부호는 빨리 커진다]
(4)의 $\tau$는 $\tau(n + 1) = 32\tau(n) + 13$을 만족하므로 $\operatorname{ch}$의 값은 $n = 0, 1, 2, 3$에서 $27$, $859$, $27483$, $879451$입니다. $\overline{\#\mathsf{I}} = \overline{3}$의 부호는 $\operatorname{ch}(3) = 879451$입니다. 항 $\mathsf{I}$의 부호 $3$과 그 부호를 적은 숫자 $\overline{3}$의 부호는 다른 수입니다.
:::

:::counterexample[부호가 아닌 수]
모든 수가 항의 부호인 것은 아닙니다. $15 = \operatorname{pair}(4, 0)$은 종류가 $4$이므로 어떤 항의 부호도 아닙니다. $0$부터 $14$까지는 모두 항의 부호입니다. $\operatorname{put}$은 부호가 아닌 수에서도 값이 있지만 그 값에는 뜻을 주지 않습니다.
:::

## 확인 질문

:::check[$\#$ 자체를 람다 항으로 λ-정의할 수 있는가라는 물음은 왜 뜻이 맞지 않는가?]
$\#$은 항을 받아 수를 내는 함수이고 λ-정의는 수를 받는 부분함수에 대한 말이기 때문입니다. λ-정의를 물을 수 있는 것은 $\operatorname{ap}$, $\operatorname{put}$, $\operatorname{ch}$처럼 부호 위에서 움직이는 함수입니다.
:::

:::check[$\operatorname{put}(\#(v_0v_1), \#\mathsf{I})$의 값은?]
$(v_0v_1)[\mathsf{I}] = \mathsf{I}v_0$이므로 $\#(\mathsf{I}v_0) = \operatorname{ap}(3, 0)$입니다. $\operatorname{pair}(3, 0) = 7$이므로 $4 \cdot 7 + 1 = 29$입니다.
:::
