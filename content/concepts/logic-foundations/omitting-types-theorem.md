---
title: 타입 생략 정리
title_en: Omitting types theorem
aliases: [생략 정리, omitting types theorem, omitting countably many types]
kind: theorem
field: logic-foundations
msc: ["03C15", "03C07"]
level: undergrad
summary: 이론에서 고립되지 않는 논리식의 집합을 생략하는 가산 모형이 있다. 이런 집합이 열로 주어지면 모두를 한꺼번에 생략하는 가산 모형도 있다. 유한한 논리식의 집합을 한 단계씩 늘려 가며 증인과 어긋나는 논리식을 넣는 방법으로 증명하고, 단계마다 번호가 가장 작은 논리식을 쓴다.
requires: [type-of-a-tuple, isolated-type, first-order-language, term-and-first-order-formula, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, formula-with-parameters, quantifier-free-formulas-and-embeddings, theory-and-elementary-equivalence, theories-that-decide-every-sentence, compactness-with-parameters, elementary-substructure, tarski-vaught-test, isomorphic-structures, countably-infinite-set, operations-on-countable-sets, strings-over-countable-alphabet-are-countable, formulas-of-countable-language-are-countable, recursion-theorem, well-ordering-principle, mathematical-induction, nonstandard-model-of-arithmetic, sentences-about-size, countably-categorical-theory]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Countable models 장, The omitting types theorem 절, Lemma lem_kuratowskiUlam 과 Omitting Types Theorem, countable.tex:34–92; 같은 절의 nowhere dense 와 meager 에 관한 Exercise 의 힌트, countable.tex:164"
    checked: original
    note: "출처는 완전한 이론과 그 포화된 모형을 정해 두고, 고립되지 않은 타입 하나에 대해, 모든 모형이 그것을 실현하는 것과 그것이 고립되는 것이 같다고 증명한다((3)). 증명은 포화된 모형 안에서 원소를 하나씩 더하면서, 더한 원소를 매개변수로 써도 타입이 고립되지 않게 한다. 이 항목은 포화된 모형을 쓰지 않고 유한한 논리식의 집합을 늘린다. 매 단계에서 논리식을 하나 더할 수 있다는 것을 귀류로 보이는 부분은 Lemma lem_kuratowskiUlam 의 증명과 같은 발상이다. 출처의 정리는 타입 하나에 대한 것이고, 164행의 힌트가 고립되지 않은 타입의 가산집합에서도 보조정리가 성립한다고 적는다((2)). 97–119행의 예는 언어가 가산이라는 가정을 뺄 수 없다는 것을 보인다. 이 강의의 언어는 모두 가산이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, $\mathrm{Frm}_L$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $n$-논리식은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. 실현, 생략, $T$에서 실현가능은 [[type-of-a-tuple|타입]]의 것이고, $T$에서 고립된다는 말은 [[isolated-type|고립된 타입]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 동형은 [[isomorphic-structures|구조의 동형]]의 것이다. 아래에서 $L$은 언어이고 $T$는 $L$-이론이며, 논리식은 $L$-논리식, 구조는 $L$-구조이다.

1. (하나를 생략하기) $T$가 만족가능하고 $n \ge 0$이 정수이며 $\Phi$가 $n$-논리식의 집합이라 하자. $\Phi$가 $T$에서 고립되지 않으면, $\Phi$를 생략하고 정의역이 가산인 $T$의 모형이 있다.
2. (열로 주어진 집합을 한꺼번에 생략하기) $T$가 만족가능하고, 자연수 $k$마다 정수 $n_k \ge 0$과 $n_k$-논리식의 집합 $\Phi_k$를 대응시키는 함수가 주어졌다고 하자. 모든 $k$에서 $\Phi_k$가 $T$에서 고립되지 않으면, 모든 $\Phi_k$를 생략하고 정의역이 가산인 $T$의 모형이 있다.
3. (모든 문장을 가르는 이론) $T$가 만족가능하고 모든 문장을 가르며 $\Phi$가 $n$-논리식의 집합이면 다음은 서로 동치이다.
   - (가) $\Phi$는 $T$에서 고립되지 않는다.
   - (나) $\Phi$를 생략하는 $T$의 모형이 있다.
   - (다) $\Phi$를 생략하고 정의역이 가산인 $T$의 모형이 있다.
4. (동형이 아닌 두 가산 모형) $T$에서 실현가능하지만 고립되지 않는 $n$-논리식의 집합이 있으면, $T$에는 정의역이 가산이고 서로 동형이 아닌 두 모형이 있다.

(1)과 (2)에서 $\Phi$가 $T$에서 실현가능할 것도, 타입일 것도 요구하지 않는다. $T$의 모형의 정의역이 유한집합일 수도 있다.
:::

:::english
Let $L$ be a language and $T$ an $L$-theory. Formulas are $L$-formulas and structures are $L$-structures.

1. (Omitting one set) Let $T$ be satisfiable, $n \ge 0$ an integer and $\Phi$ a set of $n$-formulas. If $\Phi$ is not isolated in $T$, then $T$ has a model with countable domain that omits $\Phi$.
2. (Omitting a sequence of sets at once) Let $T$ be satisfiable and suppose given a function assigning to each natural number $k$ an integer $n_k \ge 0$ and a set $\Phi_k$ of $n_k$-formulas. If no $\Phi_k$ is isolated in $T$, then $T$ has a model with countable domain that omits all the $\Phi_k$.
3. (Theories that decide every sentence) If $T$ is satisfiable and decides every sentence and $\Phi$ is a set of $n$-formulas, the following are equivalent.
   - (a) $\Phi$ is not isolated in $T$.
   - (b) Some model of $T$ omits $\Phi$.
   - (c) Some model of $T$ with countable domain omits $\Phi$.
4. (Two non-isomorphic countable models) If some set of $n$-formulas is realizable but not isolated in $T$, then $T$ has two models with countable domains that are not isomorphic to each other.

In (1) and (2) we require neither that $\Phi$ be realizable in $T$ nor that it be a type. The domain of the model of $T$ may be finite.
:::

## 직관

콤팩트성은 원하는 원소가 **있는** 모형을 줍니다. 생략 정리는 원하지 않는 원소가 **없는** 모형을 줍니다. 두 일은 모양이 다릅니다. 원소가 하나 있다는 것은 논리식의 목록 하나로 말할 수 있지만, 그런 원소가 하나도 없다는 것은 모형의 모든 원소를 살펴야 하는 말이기 때문입니다.

그래서 원소를 모두 우리가 이름 붙여 만들어 나갑니다. 변수 $x_1, x_2, x_3, \dots$를 앞으로 생길 모형의 원소의 이름으로 삼고, 그 이름들에 대해 하는 약속을 한 번에 유한 개씩 늘려 갑니다. 약속은 두 종류입니다. 하나는 "조건을 만족시키는 원소가 있다면 그 가운데 하나에 이름을 붙인다"는 것이고, 다른 하나는 "이 이름들이 가리키는 열은 $\Phi$의 어떤 논리식 하나를 어긴다"는 것입니다. 앞의 약속을 빠짐없이 하면 이름 붙은 원소들만으로 모형이 되고, 뒤의 약속을 빠짐없이 하면 그 모형이 $\Phi$를 생략합니다.

고립되지 않는다는 가정은 뒤의 약속을 할 때 쓰입니다. 지금까지 한 약속은 유한 개이므로 논리식 하나로 묶을 수 있습니다. 어긋나게 할 논리식이 $\Phi$에 하나도 없다면, 지금까지의 약속을 묶은 그 논리식이 $\Phi$를 고립시키게 됩니다.

## 증명

:::idea
(2)를 증명하면 나머지는 금방 나온다. 변수를 원소의 이름으로 써서 논리식의 유한집합을 재귀적으로 늘리고, 그 합집합에 할당판 콤팩트성을 쓴 다음, 이름 붙은 원소 전체에 타르스키–보트 판정을 쓴다. 모형은 콤팩트성을 쓸 때 한 번만 잡는다.
:::

:::hint
변수 $x_1, x_2, \dots$의 값 전체가 초등 부분구조의 정의역이 되게 하려면, 논리식의 집합에 어떤 꼴의 논리식을 넣어 두어야 하는가?
:::

:::hint
논리식의 유한집합 $\Delta$가 이미 있고, $\Phi$의 어떤 $B$에 대해서도 "$x_2$, $x_5$가 $B$를 어긴다"를 $\Delta$에 더할 수 없다고 하자. $\Delta$에서 $x_2$, $x_5$에 대해 말할 수 있는 것을 논리식 하나로 적으면, 그 논리식과 $\Phi$는 어떤 관계인가?
:::

:::hint
할 일은 가산 개이다. 할 일의 목록을 전사 $\mathbb{N} \to \{\text{할 일}\}$로 먼저 정해 두고, $j$단계에서 $j$번째 일을 한다. 더할 수 있는 논리식이 여럿이면 번호가 가장 작은 것을 쓴다.
:::

:::proof
**표기.** 전단사 $g : \mathbb{N} \to \mathrm{Frm}_L$을 하나 정하고([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (3)), $g(i)$의 번호를 $i$라 한다. $w = \langle w_1, \dots, w_n \rangle$이 자연수의 길이 $n$인 열이고 $A$가 $n$-논리식이며 $N$이 모든 $w_i$ 이상인 자연수일 때, $\sigma(i) = w_i$인 함수 $\sigma : \{1, \dots, n\} \to \{1, \dots, N\}$으로 만든 $N$-논리식 $A_\sigma$를 $A_{w \mid N}$으로 쓴다. [[formula-with-parameters|원소를 넣은 논리식]]의 (1)과 (6)의 (ii)에 의해, 모든 구조 $\mathfrak{M}$과 그 정의역 위의 [[satisfaction-in-a-structure|할당]] $s$에서

- (F) $\mathfrak{M} \models A_{w \mid N}[s]$인 것은 정확히 $\mathfrak{M} \models A[s(x_{w_1}), \dots, s(x_{w_n})]$일 때이다.

$w$에 같은 수가 되풀이되어도 된다. $n = 0$이면 $w = \varepsilon$이고 $N$은 아무 자연수이다.

$\mathcal{F}$를 $\mathrm{Frm}_L$의 유한 부분집합 $\Delta$로서, $T$의 어떤 모형과 그 정의역 위의 어떤 할당이 $\Delta$의 모든 원소를 만족시키는 것 전체의 집합이라 하자. $T$가 만족가능하므로 $\emptyset \in \mathcal{F}$이다. $\Delta \in \mathcal{F}$와 $w$가 주어지면, $\Delta$의 모든 원소가 $N$-논리식이고 $w$의 모든 성분이 $N$ 이하인 가장 작은 자연수 $N$을 $N(\Delta, w)$로 쓴다.

**증인 넣기.** $\Delta \in \mathcal{F}$이고 $A$가 $(n+1)$-논리식, $w$가 자연수의 길이 $n$인 열이라 하자($n \ge 0$). $N = N(\Delta, w)$, $m = N + 1$, $w' = w \frown \langle m \rangle$으로 두고
$$
\begin{aligned}
&h_1(\Delta, (A, n, w)) = \Delta\, \cup \\
&\quad \{((\exists x_{n+1} A)_{w \mid N} \to A_{w' \mid m})\}
\end{aligned}
$$
로 정한다. 그러면 $h_1(\Delta, (A, n, w)) \in \mathcal{F}$이다. 실제로 $T$의 모형 $\mathfrak{M}$에서 할당 $s$가 $\Delta$를 만족시킨다고 하고 $\vec{a} = \langle s(x_{w_1}), \dots, s(x_{w_n}) \rangle$이라 하자. $\mathfrak{M} \models (\exists x_{n+1} A)[\vec{a}]$이면 $\mathfrak{M} \models A[\vec{a}, b]$인 원소 $b$를, 그렇지 않으면 $b = s(x_1)$을 잡고 $s' = s[b/x_m]$으로 둔다. $\Delta$의 원소는 $N$-논리식이고 $s$와 $s'$은 $x_1, \dots, x_N$에서 같으므로 $s'$도 $\Delta$를 만족시킨다. $w_i \le N$이므로 $s'(x_{w_i}) = a_i$이고 $s'(x_m) = b$이다. (F)에 의해 $s'$은 더한 논리식을 만족시킨다.

**어긋나게 하기.** $\Delta \in \mathcal{F}$이고 $k$가 자연수, $w$가 자연수의 길이 $n = n_k$인 열이라 하자. $N = N(\Delta, w)$로 둔다. 다음을 보인다.

- (O) $\Delta \cup \{\neg B_{w \mid N}\} \in \mathcal{F}$인 $B \in \Phi_k$가 있다.

그런 $B$가 없다고 하자. $\Delta$의 원소를 번호 순서로 늘어놓은 유한 연언을 $D$라 하면 $D$는 $N$-논리식이다. $\sigma(j) = n + j$인 함수 $\sigma : \{1, \dots, N\} \to \{1, \dots, n + N\}$을 써서
$$
\begin{aligned}
G = {}&\exists x_{n+1} \cdots \exists x_{n+N} \bigl(D_\sigma \\
&\land \textstyle\bigwedge_{i=1}^{n} x_i \doteq x_{n + w_i}\bigr)
\end{aligned}
$$
로 둔다. [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (4)의 (i)과 원소를 넣은 논리식의 (6)의 (ii), (8)에 의해 $G$는 $n$-논리식이고, 구조 $\mathfrak{M}$에서 $\vec{a}$가 $G$를 만족시키는 것은 정확히 $\mathfrak{M} \models D[\vec{c}]$이고 모든 $i$에서 $a_i = c_{w_i}$인 길이 $N$인 열 $\vec{c}$가 있을 때이다.

$G$는 $T$에서 $\Phi_k$를 고립시킨다. 첫째로 $\Delta \in \mathcal{F}$이므로 $T$의 어떤 모형에서 어떤 할당 $s$가 $\Delta$를 만족시키고, $c_j = s(x_j)$, $a_i = c_{w_i}$로 두면 $\vec{a}$가 $G$를 만족시킨다. 곧 $\{G\}$는 $T$에서 실현가능하다. 둘째로 $\mathfrak{M}$이 $T$의 모형이고 $\vec{a}$가 $G$를 만족시킨다고 하자. 위의 $\vec{c}$를 잡고 $1 \le j \le N$에서 $s(x_j) = c_j$인 할당 $s$를 잡으면 $s$는 $\Delta$를 만족시킨다. $B \in \Phi_k$이면 $\Delta \cup \{\neg B_{w \mid N}\} \notin \mathcal{F}$이므로 $s$는 $\neg B_{w \mid N}$을 만족시키지 않고, (F)에 의해 $\mathfrak{M} \models B[\vec{a}]$이다. 그래서 모든 $B \in \Phi_k$에서 $T \models \forall x_1 \cdots \forall x_n (G \to B)$이다. 이것은 $\Phi_k$가 $T$에서 고립되지 않는다는 가정과 모순이다. ($\Phi_k = \emptyset$이면 (O)는 거짓이지만, 이때 $\Phi_k$는 고립되므로 가정에서 빠져 있다.)

(O)의 $B$ 가운데 번호가 가장 작은 것을 $B$라 하고([[well-ordering-principle|정렬 원리]]) $h_2(\Delta, (k, w)) = \Delta \cup \{\neg B_{w \mid N}\}$으로 정한다. $h_2(\Delta, (k, w)) \in \mathcal{F}$이다.

**할 일의 목록.** $\mathbb{N}^*$를 자연수의 유한 열 전체의 집합이라 하자. [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)에 의해 $\mathbb{N}^*$는 가산이고, [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)과 (3)에 의해 다음 두 집합도 가산이다.
$$
\begin{aligned}
P = \{&(A, n, w) : n \ge 0, \\
&w \in \mathbb{N}^* \text{의 길이는 } n, \\
&A \text{는 } (n+1)\text{-논리식}\}, \\
Q = \{&(k, w) : k \in \mathbb{N},\ w \in \mathbb{N}^* \text{의} \\
&\text{길이는 } n_k\}
\end{aligned}
$$
$k$가 다르면 $(k, w)$가 다르므로 $Q$는 무한집합이고, $w = \langle 1, \dots, 1 \rangle$의 길이를 바꾸어 가며 $(\top, n, w)$를 보면 $P$도 무한집합이다. 그래서 전단사 $e : \mathbb{N} \to P$와 $f : \mathbb{N} \to Q$가 있다.

**재귀.** [[recursion-theorem|재귀 정리]]로 함수 $\mathbb{N} \to \mathcal{F}$를
$$
\begin{gathered}
\Delta_1 = \emptyset, \\
\Delta_{j+1} = h_2\bigl(h_1(\Delta_j, e(j)), f(j)\bigr)
\end{gathered}
$$
로 정한다. $h_1$과 $h_2$의 값은 모두 정해져 있고, 어느 단계에서도 모형을 고르지 않는다. $\Delta_j \subseteq \Delta_{j+1}$이다. $\Delta^*$를 모든 $\Delta_j$의 합집합이라 하자. $\Delta^*$의 유한 부분집합은 어떤 $\Delta_j$의 부분집합이므로(원소의 개수에 대한 [[mathematical-induction|귀납]]), 그 원소들은 $T$의 어떤 모형과 어떤 할당에서 모두 만족된다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (3)에 의해, $T$의 모형 $\mathfrak{B}$와 그 정의역 위의 할당 $s$로서 $\Delta^*$의 모든 원소를 만족시키는 것이 있다. 이제
$$
K = \{s(x_j) : j \in \mathbb{N}\}
$$
로 둔다. $K$는 가산이다(가산집합의 부분집합·상·곱집합의 (2)의 (i)).

**$K$는 초등 부분구조의 정의역이다.** $A$가 $(n+1)$-논리식이고 $\vec{a}$가 $K$의 원소의 길이 $n$인 열이며 $\mathfrak{B} \models (\exists x_{n+1} A)[\vec{a}]$라 하자. $1 \le i \le n$마다 $s(x_{w_i}) = a_i$인 가장 작은 $w_i$를 잡고 $w = \langle w_1, \dots, w_n \rangle$으로 둔다. $(A, n, w) = e(j)$인 $j$에서, 어떤 $N$과 $m = N + 1$에 대하여 $((\exists x_{n+1} A)_{w \mid N} \to A_{w \frown \langle m \rangle \mid m}) \in \Delta_{j+1} \subseteq \Delta^*$이다. $s$가 이 논리식을 만족시키므로 (F)에 의해 $\mathfrak{B} \models A[\vec{a}, s(x_m)]$이고 $s(x_m) \in K$이다. [[tarski-vaught-test|타르스키–보트 판정]]의 (1)에 의해 $K$는 $\mathfrak{B}$의 어떤 초등 부분구조 $\mathfrak{K}$의 정의역이고, [[elementary-substructure|초등 부분구조와 초등 매장]]의 (2)의 (i)에 의해 $\mathfrak{K}$는 $T$의 모형이다.

**$\mathfrak{K}$는 모든 $\Phi_k$를 생략한다.** $\vec{a}$가 $K$의 원소의 길이 $n_k$인 열이라 하고 위와 같이 $w$를 잡자. $(k, w) = f(j)$인 $j$에서, 어떤 $B \in \Phi_k$와 $N$에 대하여 $\neg B_{w \mid N} \in \Delta_{j+1}$이다. (F)에 의해 $\mathfrak{B} \not\models B[\vec{a}]$이고, $\mathfrak{K}$가 초등 부분구조이므로 $\mathfrak{K} \not\models B[\vec{a}]$이다. 그래서 $\vec{a}$는 $\mathfrak{K}$에서 $\Phi_k$를 실현하지 않는다. 이것으로 (2)가 증명되었다.

**(1)** 모든 $k$에서 $n_k = n$, $\Phi_k = \Phi$로 두고 (2)를 쓴다.

**(3)** (가)⇒(다)는 (1)이고 (다)⇒(나)는 분명하다. (나)⇒(가)는 고립된 타입의 (2)의 (ii)이다.

**(4)** $\Phi$가 그런 집합이라 하자. $T$는 만족가능하므로 (1)에 의해 $\Phi$를 생략하는 가산 모형이 있고, 타입의 (1)에 의해 $\Phi$를 실현하는 가산 모형이 있다. 동형사상은 타입을 지키므로(타입의 (5)) 둘은 동형이 아니다.
:::

## 예시와 반례

:::example[산술의 표준 모형을 생략으로 다시 얻기]
$\operatorname{Th}(\mathfrak{N})$에서 $\Phi = \{\neg\, x_1 \doteq \underline{k} : k \in \mathbb{Z}_{\ge 0}\}$을 봅시다. $\underline{k}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항입니다. $\mathfrak{N}$은 $\Phi$를 생략하므로 (3)에 의해 $\Phi$는 고립되지 않습니다. $\Phi$를 생략하는 $\operatorname{Th}(\mathfrak{N})$의 모형은 $\mathfrak{N}$과 동형입니다. 모든 원소가 숫자항의 값이고, $k \ne l$이면 $\neg\, \underline{k} \doteq \underline{l}$이, 숫자항 사이의 연산과 순서도 문장으로 정해져 있으므로 $k$를 $\underline{k}$의 값으로 보내는 함수가 동형사상입니다. 한편 $\Phi$의 유한 부분집합은 $\mathfrak{N}$이 실현하므로 $\Phi$는 실현가능하고, (4)에 의해 $\operatorname{Th}(\mathfrak{N})$에는 동형이 아닌 가산 모형이 둘 있습니다.
:::

:::counterexample[고립되지만 생략하는 모형이 있는 집합]
(3)의 (나)⇒(가)에는 $T$가 모든 문장을 가른다는 가정이 쓰입니다. $L = \emptyset$, $T = \emptyset$일 때 $1$-논리식의 집합 $\{A_{=1}\}$은 자기 원소 $A_{=1}$([[sentences-about-size|크기를 말하는 문장]])이 고립시키지만, 정의역이 원소를 $2$개 갖는 구조가 생략합니다. 그래서 모든 문장을 가르지 않는 이론에서 "고립되지 않는다"는 생략하는 모형이 있기 위한 충분조건일 뿐입니다.
:::

:::example[문장의 집합을 생략하기]
$n = 0$인 경우도 정리에 들어 있습니다. $\Phi$가 문장의 집합이면 구조가 $\Phi$를 생략한다는 것은 $\Phi$의 모형이 아니라는 것입니다. $L = \emptyset$, $T = \emptyset$이고 $\Phi = \Gamma_\infty$이면, 유한한 구조가 $\Phi$를 생략합니다. 이 $\Phi$가 고립되지 않는다는 것은 다음과 같이 볼 수 있습니다. 문장 $A$가 고립시킨다면 $A$의 모형은 모두 정의역이 무한집합이고 그런 모형이 적어도 하나 있는데, 정의역이 무한집합인 $\emptyset$-구조는 모두 서로 초등 동치이므로([[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 (3)의 (i)) $A$의 모형은 정확히 정의역이 무한집합인 $\emptyset$-구조입니다. 그러면 $\{\neg A\} \cup \Gamma_\infty$는 유한 부분집합마다 큰 유한집합을 모형으로 갖지만 모형을 갖지 않아서 콤팩트성에 어긋납니다.
:::

## 확인 질문

:::check[증명에서 $w$의 성분이 서로 다르다고 가정해도 되는가?]
안 됩니다. 이름이 다른 두 변수의 값이 같을 수도 있고, 생략해야 할 열 가운데에는 같은 원소가 되풀이되는 것도 있습니다. 열 $\langle a, a \rangle$을 다루려면 $w = \langle 2, 2 \rangle$ 같은 열이 필요합니다. $G$를 만들 때 $x_i \doteq x_{n + w_i}$로 적어 두었으므로 되풀이가 있어도 증명이 그대로 통합니다. 예컨대 $w = \langle 2, 2 \rangle$이면 $G$에서 $x_1 \doteq x_2$가 나옵니다.
:::

:::check[단계마다 $\Delta_j$를 만족시키는 모형과 할당을 정해 두면 증명이 더 간단해지지 않는가?]
그렇게 하면 단계마다 모형을 하나씩 고르는 일이 생기고, 앞 단계의 모형이 다음 단계에서 그대로 쓰인다는 보장도 없습니다. 이 증명에서 정하는 것은 논리식의 유한집합 $\Delta_j$뿐이고, 그것은 $\Delta_{j-1}$과 정해 둔 목록에서 식과 가장 작은 번호로 정해집니다. "만족시키는 모형이 있다"는 $\Delta_j$에 대한 조건으로만 쓰입니다.
:::

:::check[(2)에서 $\Phi_k$를 유한 개만 생략하고 싶으면 어떻게 하는가?]
$\Phi_1, \dots, \Phi_r$만 있으면 $k > r$에서 $\Phi_k = \Phi_1$, $n_k = n_1$로 두고 (2)를 쓰면 됩니다. (1)은 $r = 1$인 경우입니다.
:::
