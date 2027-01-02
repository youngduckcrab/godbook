---
title: 구조적 귀납법
title_en: Structural Induction
aliases: [구조적 귀납, 구조 귀납법, 재귀적으로 정의된 집합, 재귀적 정의, structural induction, recursively defined set, inductively defined set]
kind: method
field: logic-foundations
msc: ["03E20", "03B10"]
level: undergrad
summary: 출발점의 원소에서 시작해 연산을 거듭 적용해 만든 집합의 모든 원소가 어떤 성질을 갖는다는 것을 증명하는 틀이다. 출발점의 원소가 성질을 갖고(기저 단계), 재료가 성질을 가지면 연산의 결과도 성질을 갖는다는 것(재귀 단계)을 연산마다 보이면 된다. 이산수학 교재에서 재귀적으로 정의한다고 말하는 집합은 출발점을 포함하고 연산에 대해 닫힌 가장 작은 집합이다.
requires: [closure-under-operations, recursion-on-uniquely-readable-closure, string-of-symbols, open-sentence, mathematical-induction, even-and-odd, divisibility]
sources:
  - ref: open-logic-project-text
    loc: "Structural Induction 절, content/methods/induction/structural-induction.tex:11–42; Inductive Definitions 절, Definition Nice terms 와 그 뒤의 설명, content/methods/induction/inductive-definitions.tex:41–73; Preliminaries 절(명제 논리), Theorem Principle of induction on formulas 와 그 증명, content/propositional-logic/syntax-and-semantics/preliminaries.tex:13–39"
    checked: original
    note: "출처는 귀납적 정의를 처음 원소의 목록과, 옛 원소에서 새 원소를 만드는 연산의 목록으로 설명하고(structural-induction.tex:19–21), 처음 원소가 성질을 갖는 것과 연산마다 재료가 성질을 가지면 결과도 가진다는 것을 보이는 틀을 'structural' 귀납법이라 부른다(15–17, 31–38행). 자연수를 처음 원소 0 과 x + 1 로 만드는 것도 든다(27–29행). 이 항목의 (5)는 1 에서 시작하는 꼴이다. inductive-definitions.tex:41–50 의 정의에는 'Nothing else is a nice term' 이라는 셋째 조항이 있다. 이 항목의 (4)가 그 조항의 뜻을 집합으로 적은 것이다. preliminaries.tex:32–39 는 논리식의 귀납 원리를, 성질을 갖는 논리식 전체가 닫혀 있고 논리식 전체가 그런 것 가운데 가장 작다는 것으로 증명한다. '왜 올바른가' 절의 논법이 이것과 같다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "3.7절 Mathematical Induction, 연습문제 12, 13, S37.xml:356–395"
    checked: original
    note: "연습문제 12 는 1/2 과 1 에서 시작해 곱과 평균으로 얻는 수가 모두 0 이상 1 이하라는 것을 규칙을 적용한 횟수에 대한 귀납법으로 증명하게 한다. 예시 '6과 10에서 더하기와 빼기로 얻는 수'는 규칙으로 만든 수의 집합을 다룬다는 점에서 같은 종류의 문제이다. 연습문제 13 은 재귀적 정의가 간단한 경우를 정하는 basis 와, 복잡한 것을 더 간단한 것으로 정하는 recursion 으로 이루어진다고 설명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
연산의 족 $\Lambda$, $n_\ell$, $o_\ell$, 규칙의 집합 $R_o$와 닫힘 $\operatorname{Clo}_{R_o}(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이고, $\langle x_1, \dots, x_n \rangle$은 [[string-of-symbols|기호열]]의 것이다. 곧 $X$는 집합이고, $\Lambda$의 원소 $\ell$마다 $X$의 원소 $n_\ell$개의 열에서 $X$의 원소 하나를 만드는 연산 $o_\ell$이 있다. $B \subseteq X$이고
$$
K = \operatorname{Clo}_{R_o}(B)
$$
라 하자. $K$는 $B$를 포함하고 모든 연산 $o_\ell$에 대해 닫힌 $X$의 부분집합 가운데 가장 작은 것이다.

$P(x)$가 $K$의 원소 $x$에 관한 [[open-sentence|열린 문장]]일 때, "모든 $x \in K$에서 $P(x)$이다"를 **구조적 귀납법**(structural induction)으로 증명하는 틀은 다음과 같다.

1. **기저 단계**(basis step): 모든 $b \in B$에서 $P(b)$임을 보인다.
2. **재귀 단계**(recursive step): $\Lambda$의 모든 원소 $\ell$과 $K$의 모든 원소 $x_1, \dots, x_{n_\ell}$에 대하여, $P(x_1), \dots, P(x_{n_\ell})$이 모두 참이면 $P\bigl(o_\ell(\langle x_1, \dots, x_{n_\ell} \rangle)\bigr)$도 참임을 보인다. $n_\ell = 0$인 연산에서는 가정이 없으므로 $P(o_\ell(\varepsilon))$을 그냥 보인다.
3. 두 단계를 마치면 모든 $x \in K$에서 $P(x)$라고 결론짓는다.

재귀 단계에서 가정하는 $P(x_1), \dots, P(x_{n_\ell})$을 **귀납 가정**이라 한다.

이 틀을 쓸 수 있는 집합에 관하여 다음이 성립한다.

4. (재귀적으로 정의된 집합) $x \in X$가 $K$의 원소인 것은 정확히 다음과 같은 $X$의 원소의 유한한 열 $x_1, \dots, x_m$($m \ge 1$)이 있을 때이다: $x_m = x$이고, $1 \le i \le m$인 모든 $i$에서 $x_i \in B$이거나, 어떤 $\ell \in \Lambda$와 $x_1, \dots, x_{i-1}$ 가운데에서 (겹침을 허락하여) 뽑은 $y_1, \dots, y_{n_\ell}$로 $x_i = o_\ell(\langle y_1, \dots, y_{n_\ell} \rangle)$이다. 그래서 "$B$의 원소는 $K$의 원소이고, $K$의 원소에 연산을 적용한 결과는 $K$의 원소이며, 이렇게 유한 번 만에 얻는 것만 $K$의 원소이다"라는 말로 정한 집합은 $\operatorname{Clo}_{R_o}(B)$이다. 이런 $K$를 $B$와 연산 $o_\ell$로 **재귀적으로 정의된 집합**(recursively defined set)이라 한다.
5. (자연수) $X = \mathbb{Z}$, $B = \{1\}$이고 연산이 $o(\langle x \rangle) = x + 1$ 하나이면 $K = \mathbb{N}$이고, 위의 틀은 [[mathematical-induction|수학적 귀납법]]의 틀이다.
:::

:::english
A family of operations $\Lambda$, $n_\ell$, $o_\ell$, the set of rules $R_o$ and the closure $\operatorname{Clo}_{R_o}(B)$ are as in (7) of "closure under rules", and $\langle x_1, \dots, x_n \rangle$ is as in "string of symbols". That is, $X$ is a set, and for each $\ell \in \Lambda$ there is an operation $o_\ell$ producing an element of $X$ from a sequence of $n_\ell$ elements of $X$. Let $B \subseteq X$ and $K = \operatorname{Clo}_{R_o}(B)$. Thus $K$ is the smallest subset of $X$ that contains $B$ and is closed under all the operations $o_\ell$.

Let $P(x)$ be an open sentence about elements $x$ of $K$. To prove "$P(x)$ for all $x \in K$" by **structural induction**, proceed as follows.

1. **Basis step**: show $P(b)$ for every $b \in B$.
2. **Recursive step**: for every $\ell \in \Lambda$ and all $x_1, \dots, x_{n_\ell} \in K$, show that if $P(x_1), \dots, P(x_{n_\ell})$ are all true, then $P\bigl(o_\ell(\langle x_1, \dots, x_{n_\ell} \rangle)\bigr)$ is true. For an operation with $n_\ell = 0$ there is no hypothesis, so one simply shows $P(o_\ell(\varepsilon))$.
3. Having completed both steps, conclude that $P(x)$ holds for all $x \in K$.

The assumptions $P(x_1), \dots, P(x_{n_\ell})$ in the recursive step are called the **induction hypothesis**.

The following hold for the sets to which this scheme applies.

4. (Recursively defined sets) An element $x \in X$ belongs to $K$ exactly when there is a finite sequence $x_1, \dots, x_m$ ($m \ge 1$) of elements of $X$ such that $x_m = x$ and, for every $1 \le i \le m$, either $x_i \in B$, or $x_i = o_\ell(\langle y_1, \dots, y_{n_\ell} \rangle)$ for some $\ell \in \Lambda$ and some $y_1, \dots, y_{n_\ell}$ taken (repetitions allowed) from $x_1, \dots, x_{i-1}$. Hence the set described by "elements of $B$ are in $K$, the result of applying an operation to elements of $K$ is in $K$, and only what is obtained in this way in finitely many steps is in $K$" is $\operatorname{Clo}_{R_o}(B)$. Such a $K$ is called the set **recursively defined** by $B$ and the operations $o_\ell$.
5. (Natural numbers) If $X = \mathbb{Z}$, $B = \{1\}$ and the only operation is $o(\langle x \rangle) = x + 1$, then $K = \mathbb{N}$ and the scheme above is that of mathematical induction.
:::

## 직관

조립 블록을 생각해 봅시다. 상자에 기본 블록이 몇 가지 들어 있고, 이미 만든 것들을 이어 더 큰 것을 만드는 방법이 몇 가지 정해져 있습니다. 기본 블록이 모두 빨간색이고, 빨간 것들만 이으면 결과도 빨간색이라면, 이 상자로 만들 수 있는 것은 모두 빨간색입니다. 기본 블록이 $B$, 잇는 방법이 연산 $o_\ell$, 만들 수 있는 것 전체가 $K$이고, "빨간색이다"가 $P(x)$입니다.

이산수학 교재에서는 이런 집합을 다음과 같은 세 문장으로 정하기도 합니다. "기저 단계: $6$과 $10$은 $S$의 원소이다. 재귀 단계: $x$와 $y$가 $S$의 원소이면 $x + y$와 $x - y$도 $S$의 원소이다. 이렇게 얻는 것만 $S$의 원소이다." 셋째 문장을 따로 적지 않더라도 "재귀적으로 정의한다"는 말에는 그 뜻이 들어 있습니다. 이 사이트는 같은 집합을 "$\{6, 10\}$을 포함하고 두 연산에 대해 닫힌 가장 작은 집합"이라고 정합니다. 첫 문장은 "포함한다", 둘째 문장은 "닫혀 있다", 셋째 문장은 "가장 작다"에 해당합니다. (4)는 두 가지 말이 같은 집합을 가리킨다는 것을 확인해 줍니다.

보통의 귀납법에서는 다음 수를 만드는 방법이 "$1$을 더한다" 하나뿐이고 재료도 하나입니다. 구조적 귀납법에서는 만드는 방법이 여럿일 수 있고 재료도 여럿일 수 있습니다. 그래서 재귀 단계를 연산마다 하나씩 보여야 하고, 귀납 가정도 재료의 수만큼 있습니다.

원소에 번호를 붙이지 않는다는 점도 편리합니다. "만드는 데 연산을 몇 번 썼는가"에 대한 강한 귀납법으로 바꾸어 쓸 수도 있지만, 그러려면 그 횟수를 먼저 정해야 합니다. 구조적 귀납법은 그 횟수를 말하지 않고 만드는 방법만 따라갑니다.

## 왜 올바른가

닫힘의 번호는 모두 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것입니다.

**틀 (1)–(3).** 두 단계를 마쳤다고 하고, 성질을 갖는 원소 전체의 집합 $T = \{x \in K : P(x)\}$를 생각합니다. 닫힘의 귀납 원리 (4)는 $T$가 두 조건을 만족하면 $K \subseteq T$라는 것입니다. 두 조건을 확인합니다.

- 닫힘의 (1)에 의해 $B \subseteq K$이고, 기저 단계에 의해 $B$의 모든 원소가 $P$를 만족하므로 $B \subseteq T$입니다.
- $(s, y) \in R_o$이고 $s$의 항이 모두 $K \cap T$에 든다고 합시다. $R_o$의 정의에 의해 어떤 $\ell$에서 $s$의 길이는 $n_\ell$이고 $y = o_\ell(s)$입니다. $s = \langle x_1, \dots, x_{n_\ell} \rangle$으로 쓰면($n_\ell = 0$이면 $s = \varepsilon$) 각 $x_i$는 $K$의 원소이고 $P(x_i)$입니다. 재귀 단계에 의해 $P(y)$이고, $K$가 연산에 대해 닫혀 있으므로(닫힘의 (2)와 (7)) $y \in K$입니다. 따라서 $y \in T$입니다.

그러므로 $K \subseteq T$, 곧 모든 $x \in K$에서 $P(x)$입니다. 기저 단계와 재귀 단계가 $T$를 "출발점을 포함하고 닫혀 있는 집합"으로 만들고, $K$가 그런 집합 가운데 가장 작다는 것이 결론을 줍니다.

**(4).** 진술의 열 $x_1, \dots, x_m$은 닫힘의 항목이 말하는 $x$의 $(R_o, B)$-형성열 $\langle x_1, \dots, x_m \rangle$입니다. 그 정의의 조건 "$(s, x_i) \in R_o$이고 $s$에 나오는 원소가 모두 $x_1, \dots, x_{i-1}$에 나오는 $s$가 있다"를 $R_o$의 정의로 풀면 진술의 조건이 됩니다. 따라서 (4)는 닫힘의 (9)의 (v), 곧 $x \in K$인 것이 정확히 $x$의 형성열이 있을 때라는 것입니다.

**(5).** $K = \mathbb{N}$인 것은 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 (3)에 있습니다. 이때 기저 단계는 $P(1)$을 보이는 것이고, 재귀 단계는 모든 자연수 $x$에서 $P(x)$이면 $P(x + 1)$임을 보이는 것입니다.

## 예시와 반례

:::example[6과 10에서 더하기와 빼기로 얻는 수]
$X = \mathbb{Z}$, $B = \{6, 10\}$이고 연산이 $x + y$와 $x - y$ 둘일 때, $K$는 짝수 전체의 집합입니다. 두 포함 관계를 따로 보입니다.

**$K$의 원소는 모두 짝수이다.** $P(x)$를 "$x$는 짝수이다"로 두고 구조적 귀납법을 씁니다.
- 기저 단계: $6 = 2 \cdot 3$, $10 = 2 \cdot 5$는 짝수입니다.
- 재귀 단계, 더하기: $x$, $y$가 [[even-and-odd|짝수]]이면 $x = 2a$, $y = 2b$인 정수 $a$, $b$가 있고 $x + y = 2(a + b)$는 짝수입니다.
- 재귀 단계, 빼기: 같은 $a$, $b$로 $x - y = 2(a - b)$는 짝수입니다.

**짝수는 모두 $K$의 원소이다.** 이번에는 짝수를 실제로 만듭니다. (4)의 열을 적어 보면
$$
6,\quad 10,\quad 10 - 6 = 4,\quad 6 - 4 = 2
$$
이므로 $2 \in K$입니다. $0 = 2 - 2$도 $K$의 원소이고, $2n \in K$이면 $2(n + 1) = 2n + 2 \in K$이므로 $0$ 이상인 모든 정수 $n$에서 $2n \in K$입니다([[mathematical-induction|수학적 귀납법]]). 또 $-2n = 0 - 2n \in K$입니다.

구조적 귀납법이 주는 것은 앞의 포함 관계 $K \subseteq \{\text{짝수}\}$뿐입니다. 뒤의 것은 원소를 만들어 보여야 합니다.
:::

:::counterexample[연산 하나를 빠뜨린 재귀 단계]
$X = \mathbb{Z}$, $B = \{1\}$이고 연산이 $o_1(\langle x \rangle) = x + 2$와 $o_2(\langle x \rangle) = 2x$ 둘이라 합시다. "$K$의 원소는 모두 홀수이다"를 증명하려고, $1$은 홀수이고 $x$가 홀수이면 $x + 2$도 홀수라는 것만 보이고 끝내면 틀립니다. $2 = o_2(\langle 1 \rangle)$는 $K$의 원소이지만 짝수입니다. $x = 1$은 홀수인데 $2x = 2$는 홀수가 아니므로 $o_2$의 재귀 단계가 거짓이고, 그 단계를 확인했다면 잘못이 드러났을 것입니다.
:::

:::counterexample[6에서 더하기만으로 얻지 못하는 짝수]
$X = \mathbb{Z}$, $B = \{6\}$이고 연산이 $x + y$ 하나라 합시다. 위의 예시와 같은 방법으로 $K$의 원소는 모두 짝수입니다. 그렇다고 짝수가 모두 $K$의 원소인 것은 아닙니다. "$x \ge 6$이다"에 구조적 귀납법을 쓰면, $6 \ge 6$이고 $x, y \ge 6$이면 $x + y \ge 12 \ge 6$이므로 $K$의 원소는 모두 $6$ 이상입니다. 따라서 짝수 $2$는 $K$의 원소가 아닙니다. 어떤 수가 $K$에 들지 **않는다**는 것은 이처럼 $K$의 모든 원소가 가지는 성질 가운데 그 수가 갖지 못한 것을 찾아 보입니다.
:::

## 확인 질문

:::check[정수 5와 10에서 시작해 연산 $o(\langle x, y \rangle) = 2x + 3y$를 거듭 적용해 얻는 정수는 모두 5의 배수일까요?]
그렇습니다. 기저 단계: $5 = 5 \cdot 1$, $10 = 5 \cdot 2$는 [[divisibility|5의 배수]]입니다. 재귀 단계: $x = 5a$, $y = 5b$이면 $2x + 3y = 5(2a + 3b)$입니다. 연산이 하나이므로 재귀 단계도 하나이고, 재료가 둘이므로 귀납 가정은 둘입니다.
:::

:::check[$B = \emptyset$이고 모든 연산에서 $n_\ell \ge 1$이면 $K$는 무엇이고, 구조적 귀납법은 무엇을 말할까요?]
시작할 것이 없으므로 $K = \emptyset$입니다. (4)로 보면 열의 첫 항 $x_1$은 $B$의 원소일 수도, 앞의 항으로 만든 것일 수도 없어서 그런 열이 하나도 없습니다. 이때 "모든 $x \in K$에서 $P(x)$"는 어떤 $P$에서든 참입니다. 기저 단계에서도 확인할 것이 없고, 재귀 단계에서도 $K$의 원소인 재료가 없습니다. 반대로 $n_\ell = 0$인 연산이 있으면 그 값 $o_\ell(\varepsilon)$이 출발점 노릇을 합니다.
:::
