---
title: 괄호를 친 식의 유일한 읽기
title_en: Unique Readability of Parenthesized Expressions
aliases: [식의 유일한 읽기, 바깥 연산 기호, 괄호와 계산 순서, unique readability, main operator, parsing of expressions]
kind: theorem
field: logic-foundations
msc: ["68R15", "03B10"]
level: undergrad
summary: 괄호를 친 식은 변수이거나 (s+t), (s×t) 꼴이고, 뒤의 경우 바깥의 연산 기호와 두 식 s, t 가 하나씩 정해진다. 바깥 연산 기호의 자리는 여는 괄호와 닫는 괄호의 개수를 세어 찾을 수 있다. 괄호를 빼면 이 성질이 사라진다.
requires: [parenthesized-expression, string-of-symbols, recursion-on-uniquely-readable-closure]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Relations and Functions 절, 괄호 없는 항의 정의와 예, Proposition(유일한 읽기)과 증명, content/methods/induction/relations.tex:42–108; Preliminaries 절(명제 논리), Proposition Unique Readability, content/propositional-logic/syntax-and-semantics/preliminaries.tex:58–88"
    checked: original
    note: "출처의 명제는 연산 기호가 하나인 nice term 에 대한 것이고, 두 읽기 [s₁ ∘ s₂] = [r₁ ∘ r₂] 에서 s₁ 과 r₁ 이 다르면 하나가 다른 것의 진앞부분이 되어 진앞부분에 관한 명제에 어긋난다는 것으로 증명한다(95–108행). 이 항목의 (1)은 같은 증명을 연산 기호가 둘인 식에 쓰고, 연산 기호도 하나로 정해진다는 것을 더했다. 반례 '괄호를 뺀 식의 두 가지 읽기'는 출처가 괄호 없는 항 b ∘ a ∘ b 를 두 가지로 읽는 예(73–82행)와 같은 발상이다. preliminaries.tex:58–88 은 명제 논리식의 같은 정리이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$, $\Sigma$, 연산 기호 $\ast$, $(s \ast t)$, 식과 그 전체 $\mathrm{Expr}_V$, 괄호의 차 $h$는 [[parenthesized-expression|괄호를 친 식]]의 것이고, 기호열, 앞부분, 이어 붙이기는 [[string-of-symbols|기호열]]의 것이다. "유일하게 읽힌다"는 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 것이다.

1. (유일한 읽기) 모든 식 $u$는 다음 가운데 정확히 하나이다.
   - (i) $u = \langle v \rangle$인 변수 $v \in V$가 있다. 그런 $v$는 하나뿐이다.
   - (ii) $u = (s \ast t)$인 연산 기호 $\ast$와 식 $s$, $t$가 있다. 그런 세 쌍 $(\ast, s, t)$는 하나뿐이다. 이 $\ast$를 $u$의 **바깥 연산 기호**라 한다.
2. (닫힘의 말로) $\mathrm{Expr}_V$는 출발점 $\{\langle v \rangle : v \in V\}$와 두 연산 $o_+$, $o_\times$에 대해 유일하게 읽힌다.
3. (찾는 법) $u = (s \ast t)$가 식이고($s$, $t$는 식) $u$에서 첫 기호 $\texttt{(}$를 뺀 나머지를 $u'$이라 하면, $s$는 $u'$의 앞부분 가운데 $\varepsilon$이 아니고 괄호의 차가 $0$인 가장 짧은 것이다. 바깥 연산 기호는 그 바로 다음 기호이다.
4. (앞쪽의 식) $s$, $s'$이 식이고 $w, w' \in \Sigma^*$이며 $s \frown w = s' \frown w'$이면 $s = s'$이고 $w = w'$이다.
:::

:::english
$V$, $\Sigma$, an operation symbol $\ast$, $(s \ast t)$, expressions and the set $\mathrm{Expr}_V$ of all of them, and the parenthesis difference $h$ are as in "fully parenthesized expression"; strings, prefixes and concatenation are as in "string of symbols". "Uniquely readable" is as in the recursion theorem on a uniquely readable closure.

1. (Unique readability) Every expression $u$ is exactly one of the following.
   - (i) There is a variable $v \in V$ with $u = \langle v \rangle$. Such a $v$ is unique.
   - (ii) There are an operation symbol $\ast$ and expressions $s$, $t$ with $u = (s \ast t)$. Such a triple $(\ast, s, t)$ is unique. This $\ast$ is called the **main operation symbol** of $u$.
2. (In terms of closures) $\mathrm{Expr}_V$ is uniquely readable with respect to the starting set $\{\langle v \rangle : v \in V\}$ and the two operations $o_+$, $o_\times$.
3. (How to find it) Let $u = (s \ast t)$ be an expression, with $s$, $t$ expressions, and let $u'$ be what remains of $u$ after removing its first symbol $\texttt{(}$. Then $s$ is the shortest among the prefixes of $u'$ that are not $\varepsilon$ and have parenthesis difference $0$. The main operation symbol is the symbol immediately after it.
4. (An expression at the front) If $s$, $s'$ are expressions, $w, w' \in \Sigma^*$ and $s \frown w = s' \frown w'$, then $s = s'$ and $w = w'$.
:::

## 직관

$((x \times y) + (x \times (y + z)))$를 보고 "맨 마지막에 하는 계산은 무엇인가"라고 물으면 가운데의 $+$라고 답하게 됩니다. 그런데 이 식에는 연산 기호가 네 개나 있습니다. 왜 꼭 그 $+$여야 할까요? 다른 연산 기호를 골라 좌우로 나누면 안 될까요? 이 정리는 안 된다고 답합니다.

까닭은 식이 끝나는 자리가 하나로 정해진다는 데 있습니다. 첫 괄호를 지우고 읽기 시작하면 바로 왼쪽 식 $s$가 나옵니다. $s$를 한 글자라도 덜 읽으면 [[parenthesized-expression|식의 진앞부분은 식이 아니라는 것]]에 걸리고, 더 읽은 것이 식이라면 이번에는 $s$가 그 식의 진앞부분이 되어 역시 걸립니다. 그래서 왼쪽 식이 정해지고, 그다음 글자가 연산 기호이고, 남은 것이 오른쪽 식입니다.

(3)은 이것을 손으로 찾는 방법입니다. 첫 괄호를 지운 뒤 여는 괄호에서 $1$을 더하고 닫는 괄호에서 $1$을 빼며 읽다가, 기호를 하나 이상 읽고 처음으로 $0$이 되는 자리에서 멈춥니다. 거기까지가 왼쪽 식입니다.

유일한 읽기가 왜 필요할까요? 식의 값을 "$(s + t)$의 값은 $s$의 값과 $t$의 값의 합"이라고 정하려면, 식이 주어졌을 때 $s$와 $t$가 하나로 정해져야 합니다. 두 가지로 읽히는 기호열이 있으면 값도 두 가지가 될 수 있습니다.

:::figure{name="unique-readability-of-parenthesized-expressions" alt="첫 괄호를 지운 식 ((x×(y+z))+(x×y)) 아래에 괄호의 차를 나타낸 꺾은선이 있다. 아홉 글자를 읽었을 때 꺾은선이 처음으로 0에 닿고, 거기까지가 s, 다음 기호 +가 동그라미를 친 바깥 연산 기호, 그 뒤가 t로 표시되어 있다."}
첫 괄호를 지우고 앞에서부터 읽은 만큼(회색 칸)의 괄호의 차 $h$를 꺾은선으로 그렸습니다. 식을 고르고 읽은 기호의 수를 늘려 보세요. 기호를 하나 이상 읽고 꺾은선이 처음으로 $0$에 닿는 곳이 왼쪽 식 $s$의 끝이고, 바로 다음 기호가 바깥 연산 기호입니다. 그 뒤에 다시 $0$이 되는 곳이 있어도 (3)이 고르는 것은 처음 것입니다.
:::

## 증명

:::idea
두 식이 같은 기호열의 앞부분이면 하나가 다른 것의 앞부분이다. 식의 진앞부분은 식이 아니므로 두 식은 같다. 첫 괄호를 지운 뒤 이것을 쓰면 왼쪽 식이 정해지고, 나머지는 앞에서부터 하나씩 지워 가면 된다.
:::

:::hint
(4)를 먼저 증명한다. $s$와 $s'$은 둘 다 $s \frown w$의 앞부분이다.
:::

:::hint
$(s \ast t) = (s' \ast' t')$에서 첫 기호를 지우면 (4)를 쓸 수 있는 꼴이 된다.
:::

:::proof
기호열의 번호는 [[string-of-symbols|기호열]]의 것이고, 식의 번호는 [[parenthesized-expression|괄호를 친 식]]의 것이다.

**(4)** $s$와 $s'$은 둘 다 같은 기호열 $s \frown w = s' \frown w'$의 앞부분이므로, 기호열의 (5)의 (iii)에 의해 $s$가 $s'$의 앞부분이거나 $s'$이 $s$의 앞부분이다. 앞의 경우에 $s \ne s'$이면 $s$는 식 $s'$의 진앞부분이므로(기호열의 (5)의 (i)) 식의 (4)에 의해 식이 아니다. 이것은 $s$가 식이라는 것에 어긋나므로 $s = s'$이다. 뒤의 경우에 $s \ne s'$이면 $s'$이 식 $s$의 진앞부분이어서 식이 아니게 되어 같은 모순이 나오므로 역시 $s = s'$이다. 그러면 소거(기호열의 (3)의 (iv))에 의해 $w = w'$이다.

**(1)** 식의 (1)에 의해 식은 $\langle v \rangle$ 꼴이거나 $(s \ast t)$ 꼴이다. 앞의 것은 길이가 $1$이고 뒤의 것은 길이가 $5$ 이상이므로 둘 다인 식은 없다. $\langle v \rangle = \langle v' \rangle$이면 기호열의 (2)에 의해 $v = v'$이다.

$(s \ast t) = (s' \ast' t')$이고 $s$, $t$, $s'$, $t'$은 식, $\ast$, $\ast'$은 연산 기호라 하자. 두 쪽은 $\langle \texttt{(} \rangle$로 시작하므로 소거에 의해
$$
\begin{aligned}
&s \frown \langle \ast \rangle \frown t \frown \langle \texttt{)} \rangle \\
&\qquad = s' \frown \langle \ast' \rangle \frown t' \frown \langle \texttt{)} \rangle
\end{aligned}
$$
이다. (4)에 의해 $s = s'$이고
$$
\langle \ast \rangle \frown t \frown \langle \texttt{)} \rangle = \langle \ast' \rangle \frown t' \frown \langle \texttt{)} \rangle
$$
이다. 맨 앞 기호와 나머지는 하나로 정해지므로(기호열의 (4)의 (ii)) $\ast = \ast'$이고 $t \frown \langle \texttt{)} \rangle = t' \frown \langle \texttt{)} \rangle$이다. 소거에 의해 $t = t'$이다.

**(2)** 유일하게 읽힌다는 것의 두 조건을 확인한다. 두 연산은 모두 두 자리이므로 $\mathrm{Expr}_V$ 위의 길이 $2$인 기호열은 식 $s$, $t$로 $\langle s, t \rangle$이다.
- (a) 식 $s$, $t$에서 $(s \ast t)$의 길이는 $5$ 이상이므로 길이가 $1$인 $\langle v \rangle$ 가운데 하나가 아니다.
- (b) $o_\ast(\langle s, t \rangle) = o_{\ast'}(\langle s', t' \rangle)$, 곧 $(s \ast t) = (s' \ast' t')$이면 (1)에 의해 $\ast = \ast'$, $s = s'$, $t = t'$이고, 그래서 $\langle s, t \rangle = \langle s', t' \rangle$이다.

**(3)** $u' = s \frown \langle \ast \rangle \frown t \frown \langle \texttt{)} \rangle$이므로 $s$는 $u'$의 앞부분이고, 식의 (1)과 (2)에 의해 $s \ne \varepsilon$이고 $h(s) = 0$이다. $p$가 $u'$의 앞부분이고 $p \ne \varepsilon$이며 $\operatorname{len}(p) < \operatorname{len}(s)$라 하자. $p$와 $s$는 둘 다 $u'$의 앞부분이므로 기호열의 (5)의 (iii)에 의해 하나가 다른 것의 앞부분이고, $p$가 더 짧으므로 기호열의 (5)의 (i)에 의해 $p$가 $s$의 진앞부분이다. 식의 (3)에 의해 $h(p) \ge 1$이므로 $h(p) \ne 0$이다. 따라서 $s$가 그런 앞부분 가운데 가장 짧다. $u'$에서 $s$ 바로 다음 기호는 $\ast$이다.
:::

## 예시와 반례

:::example[바깥 연산 기호 찾기]
$u = ((x \times (y + z)) + (x \times y))$에서 첫 괄호를 지우고 읽습니다. 괄호의 차는

| 기호 | $\texttt{(}$ | $x$ | $\times$ | $\texttt{(}$ | $y$ | $+$ | $z$ | $\texttt{)}$ | $\texttt{)}$ |
|---|---|---|---|---|---|---|---|---|---|
| $h$ | 1 | 1 | 1 | 2 | 2 | 2 | 2 | 1 | 0 |

이므로 처음 $0$이 되는 곳까지가 왼쪽 식 $s = (x \times (y + z))$이고, 다음 기호 $+$가 바깥 연산 기호이며, 마지막 괄호를 뺀 나머지 $(x \times y)$가 $t$입니다.

$s$에 같은 일을 되풀이합니다. 첫 괄호를 지우면 첫 기호가 변수 $x$이므로 한 글자만에 괄호의 차가 $0$입니다. 그래서 왼쪽 식은 $x$, 바깥 연산 기호는 $\times$, 오른쪽 식은 $(y + z)$입니다. 이렇게 변수만 남을 때까지 쪼개면 계산의 순서가 모두 드러납니다.
:::

:::counterexample[괄호를 뺀 식의 두 가지 읽기]
괄호 없이 변수에서 시작해 두 연산 $s \frown \langle + \rangle \frown t$, $s \frown \langle \times \rangle \frown t$로 만든 기호열의 집합을 생각합시다. 기호열 $x \times y + z$, 곧 $\langle x, \times, y, +, z \rangle$은 두 가지로 읽힙니다.

- $x \times y$와 $z$를 $+$로 이은 것
- $x$와 $y + z$를 $\times$로 이은 것

같은 기호열이 서로 다른 연산에서 나오므로 이 집합은 유일하게 읽히지 않습니다. 증명에서 깨지는 곳은 (4)입니다. $x$와 $x \times y$가 둘 다 이 집합의 원소인데 앞의 것이 뒤의 것의 진앞부분입니다.

학교의 수식은 "곱하기를 먼저"라는 약속으로 둘 가운데 하나를 고릅니다. 그 약속은 기호열을 만드는 두 규칙 안에는 들어 있지 않은 정보입니다.
:::

## 확인 질문

:::check[식 $(((x + y) \times z) + x)$의 바깥 연산 기호는 몇 번째 기호일까요?]
첫 괄호를 지우고 괄호의 차를 세면 $\texttt{(}$, $\texttt{(}$, $x$, $+$, $y$, $\texttt{)}$, $\times$, $z$, $\texttt{)}$에서 $1, 2, 2, 2, 2, 1, 1, 1, 0$입니다. 아홉 글자만에 $0$이 되므로 왼쪽 식은 $((x + y) \times z)$이고, 지운 첫 괄호까지 세면 바깥 연산 기호는 $11$번째 기호 $+$입니다.
:::

:::check[식 두 개를 사이에 아무것도 넣지 않고 이어 붙인 기호열이 주어졌을 때, 원래의 두 식을 알아낼 수 있을까요?]
알아낼 수 있습니다. $s \frown t = s' \frown t'$이고 네 기호열이 모두 식이면 (4)에서 $w = t$, $w' = t'$으로 두어 $s = s'$, $t = t'$입니다. 예를 들어 $(x + y)z$는 $(x + y)$와 $z$를 이어 붙인 것으로만 나뉩니다.
:::
