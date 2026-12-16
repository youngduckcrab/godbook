---
title: 1차 언어
title_en: First-Order Language
aliases: [1차 언어, 논리 기호, 비논리 기호, 변수, 매개 상수, 함수 기호, 상수 기호, 관계 기호, 자리수, 같음 기호, 어휘, first-order language, logical symbol, non-logical symbol, variable, parameter, function symbol, constant symbol, relation symbol, predicate symbol, arity, identity symbol]
kind: definition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 명제 논리의 기호에 양화사 ∀, ∃ 와 같음 기호, 변수, 매개 상수를 더하고, 자리수가 부호에 적힌 함수 기호와 관계 기호를 정수의 순서쌍으로 정한다. 함수 기호와 관계 기호의 집합을 1차 언어라 하고, 언어에 매개 상수를 모두 더한 것을 L(𝔞) 로 쓴다. 기호들이 서로 다르다는 것, 자리수가 하나로 정해진다는 것, 모든 언어가 가산이라는 것을 증명한다.
requires: [propositional-formula, pairing-of-natural-numbers, cartesian-product, countably-infinite-set, operations-on-countable-sets, injective-surjective-bijective, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "First-Order Languages 절, 기호의 목록과 언어의 예, content/first-order-logic/syntax-and-semantics/first-order-languages.tex:14–89; 같음 기호의 매크로 정의, open-logic-config.sty:161–173; Terms and Formulas 절, 상수를 0자리 함수 기호로 둘 수 있다는 설명, content/first-order-logic/syntax-and-semantics/terms-formulas.tex:32–39; Rules for Quantifiers 절, 고유변수를 상수로 둔다는 설명과 각주, content/first-order-logic/natural-deduction/quantifier-rules.tex:27–34"
    checked: original
    note: "이 항목은 open-logic-config.sty 의 기본 설정(1593행에서 prvNot, prvOr, prvAnd, prvIf, prvIff, prvTrue, prvFalse 가 켜지고 1601행에서 def 로 시작하는 태그가 꺼진 판)을 읽었다. 출처의 기호 목록(first-order-languages.tex:31–63)은 논리 기호로 연결사 ¬, ∧, ∨, →, ↔ 와 양화사 ∀, ∃, 상수 ⊥, ⊤, 두 자리 같음 기호, 가산 무한 개의 변수 v_0, v_1, … 을 두고, 비논리 기호로 n > 0 마다 가산 무한 개의 n자리 술어 A^n_0, A^n_1, …, 가산 무한 개의 상수 c_0, c_1, …, n > 0 마다 가산 무한 개의 n자리 함수 기호 f^n_0, f^n_1, … 를 두며, 괄호와 쉼표를 둔다. 22–24행은 같음 기호를 뺀 것이 비논리 기호이고 언어를 이룬다고 적는다. 이 항목과 다른 점은 다음과 같다. (가) ⊤ 와 ↔ 를 기호로 두지 않는다(명제 논리식 (5)의 줄임말). (나) 상수를 따로 두지 않고 0자리 함수 기호로 둔다. 출처의 terms-formulas.tex:32–39 가 상수를 0자리 함수 기호로 넣고 항의 정의의 둘째 조항을 없앨 수 있다고 적는데, 이 항목은 그쪽을 골랐다. (다) 자리수를 기호의 부호에 적어 두어, 기호가 자리수를 하나로 정한다((2)). (라) 관계 기호(출처의 술어)는 출처처럼 자리수가 1 이상인 것만 둔다. (마) 번호를 0 이 아니라 1 부터 매긴다. (바) 괄호와 쉼표를 기호로 두지 않는다(항과 1차 논리식 항목의 폴란드 표기). (사) 같음 기호를 ≐ 로 적는다. 출처의 같음 기호는 open-logic-config.sty:161–173 의 \\eq 로 정의되어 = 모양으로 찍힌다. 이 항목은 기호열의 같음이나 수의 같음 = 과 구별하려고 다른 모양을 쓴다. (아) 매개 상수를 모든 언어 밖에 둔다. 출처의 자연연역은 ∀ 도입 규칙의 고유변수(eigenvariable) a 를 결론과 남은 가정에 나오지 않는 상수로 두고, 각주에서 a 가 상수인데도 '고유변수'라는 말을 쓰는 것은 역사적 이유라고 적는다(quantifier-rules.tex:27–34). 출처 70–84행의 예 L_A, L_Z, L_≤ 와 86–89행의 '이 이름들은 별명(alias)일 뿐이다'라는 문장은 이 항목의 예 '산술의 언어'와 '집합론의 언어와 순서의 언어', (5)와 같은 내용이다. 이 강의는 가산 언어만 다루며, 출처 65–68행이 응용에 따라 몇 개의 기호로 언어를 제한해도 된다고 적는 것처럼 언어는 기호 전체의 부분집합이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
기호의 알파벳 $\Sigma = \mathbb{Z} \times \mathbb{Z}$, 기호 $\bot = (0, 0)$, $\neg = (0, 1)$, $\land = (0, 2)$, $\lor = (0, 3)$, ${\to} = (0, 4)$와 명제 변수 $p_n = (1, n)$은 [[propositional-formula|명제 논리식]]의 것이다. 짝짓기 함수 $\pi(k, l) = 2^{k-1}(2l - 1)$과 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다.

**논리 기호.** $\Sigma$의 원소
$$
\begin{gathered}
\forall = (0, 5), \quad \exists = (0, 6), \\
{\doteq} = (0, 7)
\end{gathered}
$$
를 각각 **전칭 양화사**(universal quantifier), **존재 양화사**(existential quantifier), **같음 기호**(identity symbol)라 한다. 여덟 기호 $\bot$, $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$, $\doteq$를 **논리 기호**(logical symbol)라 한다. 같음 기호 $\doteq$는 $\Sigma$의 원소이고, 두 대상이 같다는 뜻의 $=$와 다른 것이다.

**변수와 매개 상수.** $n \in \mathbb{N}$에 대하여
$$
x_n = (2, n), \qquad \mathfrak{a}_n = (3, n)
$$
으로 두고, $x_n$을 **변수**(variable), $\mathfrak{a}_n$을 **매개 상수**(parameter)라 한다. 변수 전체의 집합은 $\{x_n : n \in \mathbb{N}\}$, 매개 상수 전체의 집합은 $\{\mathfrak{a}_n : n \in \mathbb{N}\}$이다.

**함수 기호와 관계 기호.** 첫째 성분이 $4$인 순서쌍 $(4, m)$ ($m \in \mathbb{N}$)을 **함수 기호**(function symbol)라 하고 그 전체의 집합을 $\mathrm{Fn}$으로 쓴다. 함수 기호 $(4, m)$의 **자리수**(arity)를 $\operatorname{ar}((4, m)) = \kappa_1(m) - 1$로 정한다. 자리수가 $k$인 함수 기호를 **$k$자리 함수 기호**라 하고, $0$자리 함수 기호를 **상수 기호**(constant symbol)라 한다. 첫째 성분이 $5$이고 $\kappa_1(m) \ge 2$인 순서쌍 $(5, m)$ ($m \in \mathbb{N}$)을 **관계 기호**(relation symbol)라 하고 그 전체의 집합을 $\mathrm{Rel}$로 쓰며, 그 자리수를 $\operatorname{ar}((5, m)) = \kappa_1(m) - 1$로 정한다. $0$ 이상인 정수 $k$와 $n \in \mathbb{N}$에 대하여
$$
f^k_n = (4, \pi(k + 1, n))
$$
로 두고, $k \ge 1$이면
$$
R^k_n = (5, \pi(k + 1, n))
$$
로 둔다.

**1차 언어.** $\mathrm{Fn} \cup \mathrm{Rel}$의 부분집합 $L$을 **1차 언어**(first-order language), 줄여서 **언어**라 한다. $L$의 원소를 $L$의 **비논리 기호**(non-logical symbol)라 한다. 언어 $L$에 매개 상수를 모두 더한 집합을
$$
L(\mathfrak{a}) = L \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}
$$
으로 쓴다. 매개 상수는 어떤 언어에도 속하지 않으므로 $L(\mathfrak{a})$는 언어가 아니다.

**어휘.** 항과 논리식을 $L$과 $L(\mathfrak{a})$에 대해 한꺼번에 정의하려고, $\mathrm{Fn} \cup \mathrm{Rel} \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}$의 부분집합을 **어휘**(vocabulary)라 부른다. 언어 $L$과 $L(\mathfrak{a})$는 어휘이다. 어휘 $M$에 대하여, $M$의 원소 가운데 함수 기호이거나 매개 상수인 것을 $M$의 **항 기호**(term symbol)라 하고 매개 상수의 자리수를 $\operatorname{ar}(\mathfrak{a}_n) = 0$으로 정한다. $M$의 원소 가운데 관계 기호인 것을 $M$의 관계 기호라 한다.

다음이 성립한다.

1. (기호의 종류) 논리 기호 여덟 개는 서로 다르다. 논리 기호, 명제 변수, 변수, 매개 상수, 함수 기호, 관계 기호의 첫째 성분은 각각 $0$, $1$, $2$, $3$, $4$, $5$이므로, 이 여섯 종류 가운데 둘에 동시에 드는 $\Sigma$의 원소는 없다. $x_n = x_m$인 것은 정확히 $n = m$일 때이고, $\mathfrak{a}_n = \mathfrak{a}_m$인 것도 정확히 $n = m$일 때이다.
2. (자리수) $k \ge 0$이고 $n \in \mathbb{N}$이면 $f^k_n$은 $k$자리 함수 기호이고, 모든 함수 기호 $f$는 $f = f^k_n$인 쌍 $(k, n)$ ($k \ge 0$, $n \in \mathbb{N}$)이 정확히 하나 있다. 그 $k$는 $\operatorname{ar}(f)$이다. 마찬가지로 $k \ge 1$이고 $n \in \mathbb{N}$이면 $R^k_n$은 $k$자리 관계 기호이고, 모든 관계 기호 $R$은 $R = R^k_n$인 쌍 $(k, n)$ ($k \ge 1$, $n \in \mathbb{N}$)이 정확히 하나 있다. 관계 기호의 자리수는 $1$ 이상이다.
3. (가산) $\Sigma$는 가산이고, 따라서 모든 어휘, 특히 모든 언어 $L$과 $L(\mathfrak{a})$는 가산이다. 변수 전체의 집합, 매개 상수 전체의 집합, 그리고 $k \ge 0$마다 $k$자리 함수 기호 전체의 집합은 가산 무한이다. 이 강의는 가산 언어만 다룬다.
4. ($L$과 $L(\mathfrak{a})$) 언어 $L$에 대하여 $L \subseteq L(\mathfrak{a})$이고 $L(\mathfrak{a}) \cap (\mathrm{Fn} \cup \mathrm{Rel}) = L$이다. 언어 $L$, $L'$에 대하여 $L \subseteq L'$이면 $L(\mathfrak{a}) \subseteq L'(\mathfrak{a})$이다. 공집합 $\emptyset$도 언어이고, $\emptyset(\mathfrak{a})$는 매개 상수 전체의 집합이다.
5. (이름 붙이는 관례) 아래 항목들에서 첨자 없는 $x$, $y$, $z$(와 $x'$ 같은 것)는 아무 변수를, $c$, $d$는 상수 기호를, $f$, $g$는 함수 기호를, $R$은 관계 기호를, $\mathfrak{a}$, $\mathfrak{b}$는 매개 상수를 나타낸다. 특정한 언어를 다룰 때는 그 언어의 기호에 $\dot{0}$, $\dot{+}$, $\dot{<}$처럼 따로 이름을 붙여 쓰는데, 이 이름은 그 기호, 곧 $\Sigma$의 특정한 원소를 가리킬 뿐이다.
:::

:::english
Besides the symbols of propositional logic, $\Sigma = \mathbb{Z} \times \mathbb{Z}$ contains the quantifiers $\forall = (0,5)$, $\exists = (0,6)$, the identity symbol ${\doteq} = (0,7)$ (eight logical symbols in all), the variables $x_n = (2, n)$ and the parameters $\mathfrak{a}_n = (3, n)$, $n \in \mathbb{N}$. A **function symbol** is a pair $(4, m)$ of arity $\kappa_1(m) - 1$ (constant symbols have arity $0$), and a **relation symbol** is a pair $(5, m)$ with $\kappa_1(m) \ge 2$, of arity $\kappa_1(m) - 1$; we write $f^k_n = (4, \pi(k+1, n))$ and $R^k_n = (5, \pi(k+1, n))$. A **first-order language** is a subset $L$ of $\mathrm{Fn} \cup \mathrm{Rel}$, and $L(\mathfrak{a}) = L \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}$; parameters belong to no language. A **vocabulary** is a subset of $\mathrm{Fn} \cup \mathrm{Rel} \cup \{\mathfrak{a}_n\}$; its term symbols are its function symbols and parameters (parameters have arity $0$). Then:

1. The eight logical symbols are distinct, and logical symbols, propositional variables, variables, parameters, function symbols and relation symbols are pairwise disjoint kinds; $x_n = x_m$ iff $n = m$, and likewise for parameters.
2. Every function symbol is $f^k_n$ for exactly one pair $(k, n)$, $k \ge 0$, and then $k$ is its arity; every relation symbol is $R^k_n$ for exactly one $(k, n)$, $k \ge 1$.
3. $\Sigma$ is countable, hence so is every vocabulary; the variables, the parameters and, for each $k$, the $k$-place function symbols form countably infinite sets. This course treats countable languages only.
4. $L \subseteq L(\mathfrak{a})$, $L(\mathfrak{a}) \cap (\mathrm{Fn} \cup \mathrm{Rel}) = L$, and $L \subseteq L'$ implies $L(\mathfrak{a}) \subseteq L'(\mathfrak{a})$; the empty set is a language.
5. Naming conventions for variables, constant, function and relation symbols, and parameters; names such as $\dot{0}$, $\dot{+}$ denote particular elements of $\Sigma$.
:::

## 직관

1차 논리는 "모든 $x$에 대하여", "어떤 $x$가 있어"를 기호로 적습니다. 명제 논리의 기호에 양화사 $\forall$, $\exists$, 같음 기호 $\doteq$, 그리고 양화사가 묶을 변수 $x_1, x_2, \dots$를 더합니다. 이 여덟 논리 기호와 변수는 어느 이론을 다루든 늘 있습니다.

이론마다 달라지는 것은 비논리 기호입니다. 아래 예의 산술의 언어에는 상수 기호, 한 자리와 두 자리 함수 기호, 두 자리 관계 기호를 두고, 집합론의 언어에는 두 자리 관계 기호 하나를 둡니다. 이 강의는 쓸 수 있는 함수 기호와 관계 기호를 처음부터 모두 정수의 순서쌍으로 정해 두고, 언어를 그 가운데 몇 개를 고른 부분집합으로 둡니다. 그러면 언어가 몇 개이든 모든 기호가 같은 알파벳 $\Sigma$에 들어 있습니다.

기호의 자리수, 곧 함수나 관계가 받는 인자의 개수는 부호 $(4, \pi(k + 1, n))$의 둘째 성분에 적혀 있습니다. 짝짓기 함수 $\pi$가 전단사이므로 기호에서 $k$를 읽어낼 수 있습니다. 둘째 성분에 $k$가 아니라 $k + 1$을 넣는 것은 $\pi$의 인자가 양의 정수여야 하기 때문입니다.

매개 상수 $\mathfrak{a}_1, \mathfrak{a}_2, \dots$는 증명에서 "임의의 대상 하나"를 가리키는 이름으로 쓰려고 둡니다. 매개 상수는 어떤 언어에도 속하지 않으므로, 언어 $L$이 무엇이든 $L$의 기호와 겹치지 않는 이름이 무한히 남아 있습니다. 언어 $L$의 논리식과 매개 상수가 섞인 논리식을 한꺼번에 다루려고 $L(\mathfrak{a})$를 두고, 둘을 함께 정의하려고 "어휘"라는 말을 둡니다.

## 성질의 증명

:::proof
**(1)** [[cartesian-product|곱집합]]에서 순서쌍 $(a, b)$와 $(a', b')$이 같은 것은 정확히 $a = a'$이고 $b = b'$일 때이다. 논리 기호 여덟 개는 첫째 성분이 $0$이고 둘째 성분이 $0$부터 $7$까지 서로 다르므로 서로 다르다. 명제 변수, 변수, 매개 상수, 함수 기호, 관계 기호의 첫째 성분은 각각 $1$, $2$, $3$, $4$, $5$이고 논리 기호의 첫째 성분은 $0$이므로 둘에 동시에 드는 원소가 없다. $x_n = (2, n)$과 $x_m = (2, m)$이 같은 것은 정확히 $n = m$일 때이고, 매개 상수도 같다.

**(2)** $k \ge 0$이고 $n \in \mathbb{N}$이면 $k + 1 \in \mathbb{N}$이므로 $\pi(k + 1, n) \in \mathbb{N}$이고 $f^k_n \in \mathrm{Fn}$이다. [[pairing-of-natural-numbers|짝짓기 함수]]의 (1)에 의해 $\kappa_1(\pi(k + 1, n)) = k + 1$이므로 $\operatorname{ar}(f^k_n) = k$이다.

함수 기호 $f = (4, m)$에 대하여 $k = \kappa_1(m) - 1$, $n = \kappa_2(m)$으로 두면 $k \ge 0$, $n \in \mathbb{N}$이고 짝짓기 함수의 (1)에 의해 $\pi(k + 1, n) = \pi(\kappa_1(m), \kappa_2(m)) = m$이므로 $f = f^k_n$이다. $f = f^{k'}_{n'}$이기도 하면 $\pi(k + 1, n) = \pi(k' + 1, n')$이고, $\pi$가 단사이므로 $k + 1 = k' + 1$, $n = n'$이다. 그 $k$는 위에서 본 것처럼 $\operatorname{ar}(f)$이다.

관계 기호도 같다. $k \ge 1$이면 $\kappa_1(\pi(k + 1, n)) = k + 1 \ge 2$이므로 $R^k_n \in \mathrm{Rel}$이고 자리수는 $k$이다. 관계 기호 $(5, m)$은 $\kappa_1(m) \ge 2$이므로 $k = \kappa_1(m) - 1 \ge 1$이고, 위와 같이 $(5, m) = R^k_n$ ($n = \kappa_2(m)$)이며 그 쌍은 하나뿐이다.

**(3)** [[operations-on-countable-sets|가산집합의 연산]]의 (6)에 의해 $\mathbb{Z}$는 가산이고, 그 (3)에 의해 $\Sigma = \mathbb{Z} \times \mathbb{Z}$는 가산이며, 그 (1)에 의해 $\Sigma$의 부분집합인 어휘는 모두 가산이다.

$n$에서의 값이 $x_n$인 함수 $\mathbb{N} \to \{x_n : n \in \mathbb{N}\}$은 정의에 의해 전사이고 (1)에 의해 단사이므로 전단사이다. 그래서 변수 전체의 집합은 [[countably-infinite-set|가산 무한]]이다. 매개 상수도 같다. $k \ge 0$을 고정하면 $n$에서의 값이 $f^k_n$인 함수는 $\mathbb{N}$에서 $k$자리 함수 기호 전체의 집합으로의 함수이고, (2)에 의해 전사(모든 $k$자리 함수 기호는 어떤 $f^k_n$)이며 단사이다.

**(4)** $L \subseteq L \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}$은 합집합의 정의이다. $L(\mathfrak{a}) \cap (\mathrm{Fn} \cup \mathrm{Rel})$의 원소는 $L$의 원소이거나 매개 상수인데, (1)에 의해 매개 상수는 $\mathrm{Fn} \cup \mathrm{Rel}$에 들지 않으므로 $L$의 원소이다. 거꾸로 $L \subseteq \mathrm{Fn} \cup \mathrm{Rel}$이다. $L \subseteq L'$이면 $L \cup P \subseteq L' \cup P$이다($P$는 매개 상수 전체의 집합). $\emptyset \subseteq \mathrm{Fn} \cup \mathrm{Rel}$이고 $\emptyset \cup P = P$이다.

**(5)** 관례이다.
:::

## 예시와 반례

:::example[산술의 언어]
상수 기호 $\dot{0} = f^0_1$, 한 자리 함수 기호 $\dot{s} = f^1_1$, 두 자리 함수 기호 $\dot{+} = f^2_1$, $\dot{\times} = f^2_2$, 두 자리 관계 기호 $\dot{<} = R^2_1$로 두면
$$
L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}
$$
은 다섯 기호의 언어입니다. 부호를 계산하면 $\pi(1, 1) = 1$, $\pi(2, 1) = 2$, $\pi(3, 1) = 4$, $\pi(3, 2) = 12$이므로
$$
\begin{gathered}
\dot{0} = (4, 1), \quad \dot{s} = (4, 2), \\
\dot{+} = (4, 4), \quad \dot{\times} = (4, 12), \\
\dot{<} = (5, 4)
\end{gathered}
$$
입니다. $\dot{+}$와 $\dot{<}$는 둘째 성분이 둘 다 $4$이지만 첫째 성분이 달라 다른 기호입니다. 점을 찍은 이름은 정수 $0$, 덧셈, 순서와 구별하려는 것입니다.
:::

:::example[집합론의 언어와 순서의 언어]
두 자리 관계 기호 $\dot{\in} = R^2_1$ 하나로 된 언어 $\{\dot{\in}\}$을 집합론의 언어, 두 자리 관계 기호 $\dot{\le} = R^2_1$ 하나로 된 언어 $\{\dot{\le}\}$을 순서의 언어로 쓸 수 있습니다. 두 언어는 같은 원소 $(5, 4)$ 하나로 된 같은 집합입니다. 기호가 무엇을 뜻하는지는 언어가 정하지 않습니다.
:::

:::counterexample[자리수가 0 인 관계 기호]
순서쌍 $(5, 1)$은 관계 기호가 아닙니다. $1 = \pi(1, 1)$이므로 $\kappa_1(1) = 1 < 2$입니다. 그래서 집합 $\{(5, 1)\}$은 $\mathrm{Fn} \cup \mathrm{Rel}$의 부분집합이 아니고 언어가 아닙니다. 명제 변수처럼 참이나 거짓만 갖는 $0$자리 관계 기호는 이 강의의 1차 언어에 없습니다.
:::

## 확인 질문

:::check[함수 기호 $(4, 6)$ 의 자리수는 얼마인가?]
$6 = 2^1 \cdot 3 = \pi(2, 2)$이므로 $\kappa_1(6) = 2$이고 자리수는 $2 - 1 = 1$입니다. 곧 $(4, 6) = f^1_2$입니다.
:::

:::check[매개 상수 $\mathfrak{a}_1$ 은 언어 $L(\mathfrak{a})$ 의 상수 기호인가?]
아닙니다. 상수 기호는 $0$자리 함수 기호, 곧 첫째 성분이 $4$인 순서쌍이고, $\mathfrak{a}_1 = (3, 1)$은 첫째 성분이 $3$입니다. $\mathfrak{a}_1$은 어휘 $L(\mathfrak{a})$의 $0$자리 항 기호입니다. 또 $L(\mathfrak{a})$ 자체가 언어가 아닙니다.
:::

:::check[같음 기호는 언어 $L_A$ 의 원소인가?]
아닙니다. 같음 기호 $\doteq = (0, 7)$은 논리 기호이고, (1)에 의해 $\mathrm{Fn} \cup \mathrm{Rel}$에 들지 않으므로 어떤 언어의 원소도 아닙니다.
:::
